(function registerMagicWeaponCalculator() {
  window.MHXYCalculatorRegistry = window.MHXYCalculatorRegistry || {
    calculators: [],
    register(calculator) {
      this.calculators.push(calculator);
    }
  };

  /**
   * 计算法系武器带来的法伤。
   * 公式来源：用户提供的项目口径。
   * 1. 武器每 4 点伤害 = 1 点法伤
   * 2. 附加属性贡献：
   *    - 1 点魔力 = 0.7 法伤
   *    - 1 点力量 = 0.4 法伤
   *    - 1 点体质 = 0.3 法伤
   *    - 1 点耐力 = 0.2 法伤
   * @param {Object} params
   * @param {number} params.weaponDamage
   * @param {number} params.magic
   * @param {number} params.strength
   * @param {number} params.physique
   * @param {number} params.endurance
   * @returns {{weaponMagicDamage: number, bonusMagicDamage: number, totalMagicDamage: number}}
   */
  function calculateMagicWeaponDamage(params) {
    const weaponMagicDamage = params.weaponDamage / 4;
    const bonusMagicDamage =
      params.magic * 0.7 +
      params.strength * 0.4 +
      params.physique * 0.3 +
      params.endurance * 0.2;

    return {
      weaponMagicDamage,
      bonusMagicDamage,
      totalMagicDamage: weaponMagicDamage + bonusMagicDamage
    };
  }

  window.MHXYCalculatorRegistry.register({
    id: 'magic-weapon',
    name: '法系武器法伤计算',
    description: '根据武器伤害与附加属性，计算这把武器可提供的法伤收益。',
    tag: '法系',
    buttonText: '计算法伤',
    inputs: [
      {
        id: 'weaponDamage',
        label: '武器伤害',
        type: 'number',
        defaultValue: 600,
        min: 0,
        step: '0.01',
        placeholder: '请输入武器伤害'
      },
      {
        id: 'magic',
        label: '附加魔力',
        type: 'number',
        defaultValue: 0,
        step: '0.01',
        placeholder: '请输入附加魔力'
      },
      {
        id: 'strength',
        label: '附加力量',
        type: 'number',
        defaultValue: 0,
        step: '0.01',
        placeholder: '请输入附加力量'
      },
      {
        id: 'physique',
        label: '附加体质',
        type: 'number',
        defaultValue: 0,
        step: '0.01',
        placeholder: '请输入附加体质'
      },
      {
        id: 'endurance',
        label: '附加耐力',
        type: 'number',
        defaultValue: 0,
        step: '0.01',
        placeholder: '请输入附加耐力'
      }
    ],
    getInitialResultText() {
      return '等待计算';
    },
    calculate(values) {
      return calculateMagicWeaponDamage(values);
    },
    formatResult(result) {
      return [
        `总法伤：${result.totalMagicDamage.toFixed(2)}`,
        `武器折算：${result.weaponMagicDamage.toFixed(2)}`,
        `附加属性：${result.bonusMagicDamage.toFixed(2)}`
      ].join(' / ');
    }
  });
}());
