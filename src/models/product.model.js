export class Product {
  constructor({ id, name, price, stock }) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
  }

  static validate(data) {
    const errors = [];
    if (typeof data.name !== 'string' || data.name.trim() === '') {
      errors.push('Le nom est obligatoire');
    }
    if (typeof data.price !== 'number' || Number.isNaN(data.price) || data.price < 0) {
      errors.push('Le prix doit être un nombre positif ou nul');
    }
    if (!Number.isInteger(data.stock) || data.stock < 0) {
      errors.push('Le stock doit être un entier positif ou nul');
    }
    return errors;
  }
}
