// Book blueprint
class Book{
    constructor(tittle, author, pages, status){
        this.id = crypto.randomUUID();
        this.title = tittle;
        this.author = author;
        this.pages = pages;
        this.status = status;
    }
}

//Library logic
class Library{
    constructor(){
        this.myLibrary = [];
    }

    addBook(book){
        this.myLibrary.push(book);
    }
    removeBook(id){
        this.myLibrary = this.myLibrary.filter(book =>book.id !== id)
    }
    toggleStatus(id){
        const book = this.myLibrary.find((book) => book.id === id);
        if(book){
            book.status = !book.status;
        }
    }
}

//UI handling
class BookDisplay{
    constructor(library){
        this.library = library;
        this.bookDisplay = document.querySelector(".card-container");
        this.cardPlus = document.querySelector(".cardPlus");

    }

    render(){
        
    this.bookDisplay.innerHTML = "";
    this.bookDisplay.appendChild(this.cardPlus);

    this.library.myLibrary.forEach(book => {
        const bookCard = document.createElement("div");
        bookCard.classList.add("card" ); 
        
        bookCard.innerHTML =
         `
         <div>
         <h3>${book.title}</h3>
        <p><strong>Author: ${book.author}</strong></p>
        <p><strong>No. of pages: ${book.pages}</strong></p>
        <p><strong>Status: ${book.status ? "Read" : "Not read yet"}</strong></p>
         </div>
        <div class="card-btn">
            <button class="remove-btn">Remove</button>
            <button class="toggle-btn">Toggle Status</button>
        </div>
        
        `;

        bookCard.querySelector(".remove-btn").addEventListener("click", () => {
        app.removeBook(book.id);
        });

        bookCard.querySelector(".toggle-btn").addEventListener("click", () => {
        app.toggleStatus(book.id);
        });

        this.bookDisplay.insertBefore(bookCard,this.cardPlus);
    });

    }
}

//App controller

class App {
  constructor() {
    this.library = new Library();
    this.display = new BookDisplay(this.library);
    this.initModal();
    this.initForm();
  }

  addBook(title, author, pages, status) {
    const book = new Book(title, author, pages, status);
    this.library.addBook(book);
    this.display.render();
  }

  removeBook(id) {
    this.library.removeBook(id);
    this.display.render();
  }

  toggleStatus(id) {
    this.library.toggleStatus(id);
    this.display.render();
  }

  initForm() {
    const form = document.getElementById("bookForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("title").value;
      const author = document.getElementById("author").value;
      const pages = document.getElementById("pages").value;
      const status = document.getElementById("status").checked;

      this.addBook(title, author, pages, status);
      form.reset();
      document.querySelector(".modal").style.display = "none";
    });
  }

  initModal() {
    const modal = document.querySelector(".modal");
    const cardPlus = document.querySelector(".cardPlus");
    const closeBtn = document.querySelector(".close");
    const cancelBtn = document.querySelector(".cancel-btn");

    cardPlus.addEventListener("click", () => modal.style.display = "block");
    closeBtn.addEventListener("click", () => modal.style.display = "none");
    cancelBtn.addEventListener("click", () => modal.style.display = "none");
  }
}
//Launch the app
const app = new App();


