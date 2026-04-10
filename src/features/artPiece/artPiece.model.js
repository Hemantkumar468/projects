// Please don't change the pre-written code
// Import the necessary modules here

export default class ArtPiece {
  constructor(id, title, artist, year, imageUrl) {
    this.id = id;
    this.title = title;
    this.artist = artist;
    this.year = year;
    this.imageUrl = imageUrl;
  }

  static db = [];

  static create({ title, artist, year, imageUrl }) {
    const artPiece = new ArtPiece(
      ArtPiece.db.length + 1,
      title,
      artist,
      year,
      imageUrl
    );
    ArtPiece.db.push(artPiece);
    return artPiece;
  }

  static findAll(query) {
    // Return the entire collection
    return ArtPiece.db;
  }

  static findOne(id) {
    // Find a specific piece where the ID matches
    return ArtPiece.db.find((piece) => piece.id === parseInt(id));
  }

  static update(id, data) {
    // Find the index of the piece to be updated
    const index = ArtPiece.db.findIndex((piece) => piece.id === parseInt(id));
    
    if (index !== -1) {
      // Merge existing data with new data, ensuring the ID stays the same
      ArtPiece.db[index] = { ...ArtPiece.db[index], ...data, id: parseInt(id) };
      return ArtPiece.db[index];
    }
    return null;
  }

  static delete(id) {
    // Find the index of the piece to be deleted
    const index = ArtPiece.db.findIndex((piece) => piece.id === parseInt(id));
    
    if (index !== -1) {
      // Remove the item from the array and return the deleted object
      return ArtPiece.db.splice(index, 1)[0];
    }
    return null;
  }
}