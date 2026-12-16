// CHEN'S OWN CODE TASK
// Replace the return value below with your own halving formula.
//
// Inputs:
// - height: block height, starting at 0
// - policy.initialReward: reward for the first period
// - policy.halvingInterval: number of blocks before each halving
// - policy.supplyCap: maximum total supply (the chart applies the cap)
//
// Expected checks with the default policy:
// height 0 -> 50
// height 2 -> 50
// height 3 -> 25
// height 6 -> 12.5
// height 9 -> 6.25
window.ChenPolicy = {
  blockReward(height, policy) {
    const interval = policy.halvingInterval /* 第一步：每几页砍一次 */;
    return policy.initialReward / 2 ** Math.floor(height / interval)  /* 第二步：初始奖励 ÷ 2的halvings次方 */;
  }
};
