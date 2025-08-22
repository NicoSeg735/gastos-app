import { useState, useEffect } from "react";

export default function DateInput({ 
  id, 
  name, 
  value = "", 
  onChange, 
  disabled = false, 
  className = "", 
  placeholder = "DD/MM/YYYY",
  ...props 
}) {
  const [displayValue, setDisplayValue] = useState("");

  // Sincronizar con el valor externo
  useEffect(() => {
    setDisplayValue(value || "");
  }, [value]);

  const formatDate = (input) => {
    // Remover todos los caracteres que no sean dígitos
    const numbers = input.replace(/\D/g, "");
    
    // Aplicar formato DD/MM/YYYY
    let formatted = numbers;
    if (numbers.length >= 2) {
      formatted = numbers.slice(0, 2) + "/" + numbers.slice(2);
    }
    if (numbers.length >= 4) {
      formatted = numbers.slice(0, 2) + "/" + numbers.slice(2, 4) + "/" + numbers.slice(4, 8);
    }
    
    return formatted;
  };

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    
    // Si está borrando, permitir borrar libremente
    if (inputValue.length < displayValue.length) {
      const formatted = formatDate(inputValue);
      setDisplayValue(formatted);
      
      if (onChange) {
        onChange({
          target: {
            name: name,
            value: formatted
          }
        });
      }
      return;
    }
    
    // Para nuevos caracteres, solo permitir números
    const lastChar = inputValue.slice(-1);
    if (!/\d/.test(lastChar) && inputValue.length > displayValue.length) {
      return; // Ignorar caracteres no numéricos
    }
    
    const formatted = formatDate(inputValue);
    
    // Limitar a 10 caracteres (DD/MM/YYYY)
    if (formatted.length <= 10) {
      setDisplayValue(formatted);
      
      if (onChange) {
        onChange({
          target: {
            name: name,
            value: formatted
          }
        });
      }
    }
  };

  const handleKeyDown = (e) => {
    // Permitir teclas especiales
    const allowedKeys = [
      "Backspace", "Delete", "Tab", "Escape", "Enter", "Home", "End",
      "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"
    ];
    
    if (allowedKeys.includes(e.key)) {
      return;
    }
    
    // Permitir shortcuts de teclado
    if ((e.ctrlKey || e.metaKey) && ["a", "c", "v", "x", "z"].includes(e.key.toLowerCase())) {
      return;
    }
    
    // Para otros caracteres, solo permitir números
    if (!/^\d$/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text");
    const formatted = formatDate(pastedText);
    
    if (formatted.length <= 10) {
      setDisplayValue(formatted);
      
      if (onChange) {
        onChange({
          target: {
            name: name,
            value: formatted
          }
        });
      }
    }
  };

  return (
    <input
      id={id}
      name={name}
      type="text"
      value={displayValue}
      onChange={handleInputChange}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      disabled={disabled}
      className={className}
      placeholder={placeholder}
      maxLength={10}
      {...props}
    />
  );
}
