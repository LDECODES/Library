const myLibrary = [];

function Book( name, author, pageNo, status) { 
    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
    this.pageNo = pageNo;
    this.status = status;
    
  // the constructor...
}

function addBookToLibrary(name, author, pageNo, status) {
   const newBook = new Book( name, author, pageNo, status)  // take params, create a book then store it in the array
   myLibrary.push(newBook);
    
}


addBookToLibrary("jaden", "jaden", 223, true);

console.log(myLibrary)