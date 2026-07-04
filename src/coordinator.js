export class Coordinator {
  constructor(subagent) {
    this.subagent = subagent;
    this.interventions = 0;
    this.errorRecoveries = 0;
    this.results = [];
  }

  async execute(query) {
    try {
      const outcome = await this.subagent.process(query);
      if (outcome.status === 'escalated') {
        this.interventions++;
      }
      if (outcome.attemptLog && outcome.attemptLog.some(a => a.status === 'error')) {
        const recovered = outcome.attemptLog.filter(a => a.status === 'error').length;
        this.errorRecoveries += recovered;
      }
      this.results.push(outcome);
      return outcome;
    } catch (err) {
      this.interventions++;
      this.results.push({ status: 'crashed', error: err.message });
      return { status: 'crashed', error: err.message };
    }
  }

  async executeAll(queries) {
    const start = Date.now();
    for (const q of queries) {
      await this.execute(q);
    }
    const duration = Date.now() - start;

    const successCount = this.results.filter(r => r.status === 'success').length;
    const escalatedCount = this.results.filter(r => r.status === 'escalated').length;
    const crashedCount = this.results.filter(r => r.status === 'crashed').length;

    return {
      interventions: this.interventions,
      errorRecoveries: this.errorRecoveries,
      totalQueries: queries.length,
      successCount,
      escalatedCount,
      crashedCount,
      duration,
      results: this.results,
    };
  }
}
