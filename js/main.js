(function initializeApplication() {
  const calculatorNavElement = document.getElementById('calculator-nav');
  const calculatorDetailElement = document.getElementById('calculator-detail');
  const registry = window.MHXYCalculatorRegistry;

  if (!calculatorNavElement || !calculatorDetailElement || !registry || !Array.isArray(registry.calculators)) {
    return;
  }

  if (registry.calculators.length === 0) {
    renderEmptyState(calculatorDetailElement);
    return;
  }

  let activeCalculatorId = registry.calculators[0].id;

  renderCalculatorNav();
  renderActiveCalculator();

  /**
   * 这里只负责页面渲染与事件绑定，不承载业务计算。
   * @param {HTMLElement} container
   */
  function renderEmptyState(container) {
    const emptyStateElement = document.createElement('div');
    emptyStateElement.className = 'empty-state';
    emptyStateElement.innerHTML = '<h3>暂无计算器</h3><p>后续可以直接在 js/calculators/ 目录中新增计算器文件。</p>';
    container.appendChild(emptyStateElement);
  }

  function renderCalculatorNav() {
    calculatorNavElement.innerHTML = '';

    registry.calculators.forEach((calculator) => {
      const buttonElement = document.createElement('button');
      buttonElement.type = 'button';
      buttonElement.className = `calculator-nav__button${calculator.id === activeCalculatorId ? ' is-active' : ''}`;
      buttonElement.innerHTML = `<span class="calculator-nav__title">${calculator.name}</span>`;

      buttonElement.addEventListener('click', () => {
        activeCalculatorId = calculator.id;
        renderCalculatorNav();
        renderActiveCalculator();
      });

      calculatorNavElement.appendChild(buttonElement);
    });
  }

  function renderActiveCalculator() {
    const calculator = registry.calculators.find((item) => item.id === activeCalculatorId);

    calculatorDetailElement.innerHTML = '';

    if (!calculator) {
      renderEmptyState(calculatorDetailElement);
      return;
    }

    calculatorDetailElement.appendChild(createCalculatorCard(calculator));
  }

  /**
   * 根据计算器元数据生成卡片。
   * @param {Object} calculator
   * @returns {HTMLElement}
   */
  function createCalculatorCard(calculator) {
    const cardElement = document.createElement('article');
    const formElement = document.createElement('form');
    const resultElement = document.createElement('div');

    cardElement.className = 'calculator-card';
    formElement.className = 'calculator-form';
    resultElement.className = 'result';

    cardElement.innerHTML = [
      '<div class="calculator-card__header">',
      `  <div><h3>${calculator.name}</h3><p class="calculator-card__description">${calculator.description}</p></div>`,
      `  <span class="calculator-card__pill">${calculator.tag}</span>`,
      '</div>'
    ].join('');

    calculator.inputs.forEach((inputConfig) => {
      formElement.appendChild(createField(inputConfig));
    });

    const buttonWrapper = document.createElement('div');
    const submitButton = document.createElement('button');
    buttonWrapper.className = 'calculator-actions';
    submitButton.type = 'submit';
    submitButton.textContent = calculator.buttonText || '开始计算';
    buttonWrapper.appendChild(submitButton);

    updateResultView(resultElement, calculator.getInitialResultText());

    formElement.addEventListener('submit', (event) => {
      event.preventDefault();

      const values = readFormValues(formElement, calculator.inputs);
      const result = calculator.calculate(values);
      const displayText = calculator.formatResult(result, values);
      const hintText = typeof calculator.getResultHint === 'function'
        ? calculator.getResultHint(result, values)
        : '';
      updateResultView(resultElement, displayText, hintText);
    });

    formElement.appendChild(buttonWrapper);
    cardElement.appendChild(formElement);
    cardElement.appendChild(resultElement);

    return cardElement;
  }

  /**
   * 生成单个输入字段。
   * @param {Object} inputConfig
   * @returns {HTMLElement}
   */
  function createField(inputConfig) {
    const fieldElement = document.createElement('div');
    const labelElement = document.createElement('label');
    let controlElement;

    fieldElement.className = 'field';
    labelElement.setAttribute('for', inputConfig.id);
    labelElement.textContent = inputConfig.label;

    if (inputConfig.type === 'select') {
      controlElement = document.createElement('select');

      inputConfig.options.forEach((optionConfig) => {
        const optionElement = document.createElement('option');
        optionElement.value = optionConfig.value;
        optionElement.textContent = optionConfig.label;
        controlElement.appendChild(optionElement);
      });
    } else {
      controlElement = document.createElement('input');
      controlElement.type = inputConfig.type || 'number';
      controlElement.inputMode = inputConfig.inputMode || 'decimal';
      controlElement.placeholder = inputConfig.placeholder || '';
      controlElement.step = inputConfig.step || 'any';
      controlElement.value = inputConfig.defaultValue;
      controlElement.min = inputConfig.min;
    }

    controlElement.id = inputConfig.id;
    controlElement.name = inputConfig.id;

    fieldElement.appendChild(labelElement);
    fieldElement.appendChild(controlElement);

    return fieldElement;
  }

  /**
   * 从表单中读取并转换输入值。
   * @param {HTMLFormElement} formElement
   * @param {Array<Object>} inputs
   * @returns {Object}
   */
  function readFormValues(formElement, inputs) {
    return inputs.reduce((values, inputConfig) => {
      const control = formElement.elements.namedItem(inputConfig.id);
      const rawValue = control ? control.value : '';

      if (inputConfig.type === 'select') {
        values[inputConfig.id] = rawValue;
        return values;
      }

      values[inputConfig.id] = Number(rawValue || 0);
      return values;
    }, {});
  }

  /**
   * 渲染结果区域。
   * @param {HTMLElement} resultElement
   * @param {string} resultText
   * @param {string} hintText
   */
  function updateResultView(resultElement, resultText, hintText) {
    resultElement.innerHTML = [
      `<p class="result__value">${resultText}</p>`,
      `<p class="result__hint">${hintText || ''}</p>`
    ].join('');
  }
}());
