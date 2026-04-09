document.addEventListener('DOMContentLoaded', () => {
  const display = document.getElementById('display');
  const buttons = document.querySelectorAll('.btn');
  const clickSound = document.getElementById('clickSound');

  // Función para reproducir sonido
  const playSound = () => {
    if (clickSound) {
      clickSound.currentTime = 0;
      clickSound.play().catch(e => console.log("Sonido bloqueado por el navegador hasta la interacción", e));
    }
  };

  // Función principal para manejar las entradas
  const handleInput = (input, action) => {
    playSound();

    if (action === 'clear' || input === 'Escape' || input === 'c' || input === 'C') {
      display.value = '';
      return;
    }

    if (action === 'delete' || input === 'Backspace') {
      display.value = display.value.slice(0, -1);
      return;
    }

    if (action === 'calculate' || input === 'Enter' || input === '=') {
      try {
        // Reemplazar símbolos visuales por operadores matemáticos válidos
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
        
        // Evaluación segura básica
        if (expression) {
          // Usamos Function en lugar de eval directo por mejores prácticas
          const result = new Function('return ' + expression)();
          
          // Limitar los decimales para evitar desbordamientos visuales
          display.value = Number.isInteger(result) ? result : parseFloat(result.toFixed(8));
        }
      } catch (error) {
        display.value = 'Error';
        setTimeout(() => display.value = '', 1500);
      }
      return;
    }

    // Manejo de números y operadores
    const validKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/'];
    if (validKeys.includes(input)) {
      // Reemplazo visual para los operadores de multiplicación y división
      let visualInput = input;
      if (input === '*') visualInput = '×';
      if (input === '/') visualInput = '÷';
      if (input === '-') visualInput = '−';

      // Evitar múltiples operadores o puntos consecutivos
      const lastChar = display.value.slice(-1);
      const isOperator = ['+', '−', '×', '÷', '.'].includes(visualInput);
      const isLastCharOperator = ['+', '−', '×', '÷', '.'].includes(lastChar);

      if (isOperator && isLastCharOperator) {
        // Reemplazar el operador anterior si se presiona uno nuevo
        display.value = display.value.slice(0, -1) + visualInput;
      } else {
        display.value += visualInput;
      }
    }
  };

  // Event Listeners para clics
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const key = button.getAttribute('data-key');
      const action = button.getAttribute('data-action');
      handleInput(key, action);
    });
  });

  // Event Listener para teclado
  document.addEventListener('keydown', (e) => {
    // Prevenir el comportamiento por defecto de 'Enter' para que no envíe formularios accidentalmente
    if (e.key === 'Enter') {
      e.preventDefault();
    }
    
    const keyMap = {
      'c': 'clear',
      'C': 'clear',
      'Escape': 'clear',
      'Backspace': 'delete',
      'Enter': 'calculate',
      '=': 'calculate'
    };

    const action = keyMap[e.key] || null;
    handleInput(e.key, action);
  });
});