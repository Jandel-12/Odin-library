myLibrary = [];

function Book(title,author,pages,status)
{
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = status;
}

function addBook(title,author,pages,status)
{
    const newBook = new Book(title,author,pages,status);

    myLibrary.push(newBook);

    displayBooks();
}

function displayBooks()
{
    const bookDisplay = document.querySelector(".card-container");
    const cardPlus = document.querySelector(".cardPlus");

    bookDisplay.innerHTML = "";
    bookDisplay.appendChild(cardPlus);

    myLibrary.forEach((book) => {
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
            <button onclick="removeBook('${book.id}')">Remove</button>
            <button onclick="toggleStatus('${book.id}')">Toggle Status</button>
        </div>
        
        `;

        bookDisplay.insertBefore(bookCard,cardPlus);
    });


}

function removeBook(id)
{
    myLibrary =myLibrary.filter((book) =>{
        book.id !== id;
    })
    displayBooks();
}

function toggleStatus(id) {
    const book = myLibrary.find((book) => book.id === id);
    if (book) {
        book.status = !book.status;
    }
    displayBooks();
}


const form = document.getElementById("bookForm");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const status = document.getElementById("status").checked;

    addBook(title, author, pages, status);

    form.reset();
});


 cardPlus = document.querySelector(".cardPlus");
const modal = document.querySelector(".modal");
const closeBtn = document.querySelector(".close")
const cancel = document.querySelector(".cancel-btn")

cardPlus.addEventListener('click', function()
{
    modal.style.display = "block";
});
closeBtn.addEventListener('click', function()
{
    modal.style.display = "none";
});
cancel.addEventListener('click', function()
{
    modal.style.display = "none";
});

addBook("The Hobbit", "J. R. R. Tolkien", 320, false);


