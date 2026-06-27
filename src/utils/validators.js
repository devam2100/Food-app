export const validateName = (name) => {
  if (!name || !name.trim()) return 'Full name is required';
  if (name.trim().length < 2) return 'Name must be at least 2 characters';
  if (name.trim().length > 50) return 'Name cannot exceed 50 characters';
  if (!/^[a-zA-Z\s]+$/.test(name.trim())) return 'Name can only contain letters and spaces';
  return null;
};

export const validatePhone = (phone) => {
  if (!phone || !phone.trim()) return 'Phone number is required';
  const cleaned = phone.replace(/\s|-/g, '');
  if (!/^(\+91)?[6-9]\d{9}$/.test(cleaned)) {
    return 'Enter a valid 10-digit Indian mobile number (e.g. 9876543210)';
  }
  return null;
};

export const validateAddress = (address) => {
  if (!address || !address.trim()) return 'Delivery address is required';
  if (address.trim().length < 10) return 'Address must be at least 10 characters';
  if (address.trim().length > 200) return 'Address cannot exceed 200 characters';
  return null;
};

export const validateDeliveryInstructions = (instructions) => {
  if (!instructions) return null;
  if (instructions.length > 300) return 'Instructions cannot exceed 300 characters';
  return null;
};

export const validateCheckoutForm = (formData) => {
  const errors = {};

  const nameError = validateName(formData.name);
  if (nameError) errors.name = nameError;

  const phoneError = validatePhone(formData.phone);
  if (phoneError) errors.phone = phoneError;

  const addressError = validateAddress(formData.address);
  if (addressError) errors.address = addressError;

  const instructionsError = validateDeliveryInstructions(formData.deliveryInstructions);
  if (instructionsError) errors.deliveryInstructions = instructionsError;

  return { errors, isValid: Object.keys(errors).length === 0 };
};
