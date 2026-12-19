
const bookForm = document.getElementById('bookForm')
const bookNameControl = document.getElementById('bookName')
const bookAuthorControl = document.getElementById('bookAuthor')
const bookPriceControl = document.getElementById('bookPrice')
const bookQuantityControl = document.getElementById('bookQuantity')
const bookCategoryControl = document.getElementById('bookCategory')

const Addbtncontrol = document.getElementById('addBtn')
const updatebtn = document.getElementById('updateBtn')

const bookselection = document.getElementById('books')
const bookcontainer = document.getElementById('bookContainer')


let bookArr = [
    {
        bookId: 1,
        bookName: "The Alchemist",
        bookAuthor: "Paulo Coelho",
        bookPrice: 250,
        bookQuantity: 10,
        bookCategory: "Fiction"
    },
    {
        bookId: 2,
        bookName: "Atomic Habits",
        bookAuthor: "James Clear",
        bookPrice: 350,
        bookQuantity: 15,
        bookCategory: "Biography"
    },
    {
        bookId: 3,
        bookName: "A Brief History of Time",
        bookAuthor: "Stephen Hawking",
        bookPrice: 400,
        bookQuantity: 12,
        bookCategory: "Science"
    },
    {
        bookId: 4,
        bookName: "Clean Code",
        bookAuthor: "Robert C. Martin",
        bookPrice: 500,
        bookQuantity: 5,
        bookCategory: "Technology"
    },
    {
        bookId: 5,
        bookName: "The Great Gatsby",
        bookAuthor: "F. Scott Fitzgerald",
        bookPrice: 300,
        bookQuantity: 8,
        bookCategory: "Fiction"
    }
];


// LocalStorage
if (localStorage.getItem('bookArr')) {
    bookArr = JSON.parse(localStorage.getItem('bookArr'))
}
else {
    localStorage.setItem('bookArr', JSON.stringify(bookArr))
}


// Read
function createTable(arr) {

    let result = ''

    arr.forEach((ele, i) => {

        result += `
        <tr id="${ele.bookId}">

        <td>${i + 1}</td>

        <td>${ele.bookName}</td>

        <td>${ele.bookAuthor}</td>

        <td>₹${ele.bookPrice}</td>

        <td>${ele.bookQuantity}</td>

        <td>${ele.bookCategory}</td>

        <td>
        <button class="btn btn-sm btn-outline-success"
        data-id="${ele.bookId}" onclick="onEdit(this)">
        <i class="fa-solid fa-pen-to-square"></i> Edit
        </button>
        </td>

        <td>
        <button class="btn btn-sm btn-outline-danger"
        data-id="${ele.bookId}" onclick="onRemove(this)">
        <i class="fa-solid fa-trash"></i> Delete
        </button>
        </td>

        </tr>
        `
    })

    bookcontainer.innerHTML= result

}


createTable(bookArr)


    // Create
    function onAdd(ele) {

        ele.preventDefault()

        let Obj = {

            bookName: bookNameControl.value,
            bookAuthor: bookAuthorControl.value,
            bookPrice: Number(bookPriceControl.value),
            bookQuantity: bookQuantityControl.value,
            bookCategory: Number(bookCategoryControl.value),
            bookId: crypto.randomUUID()

        }

        console.log(Obj)

        bookArr.push(Obj)

        bookForm.reset()

        localStorage.setItem("bookArr", JSON.stringify(bookArr))

       createTable(bookArr)

        Swal.fire({
            title: "Book added successfully!!",
            icon: "success",
            timer: 3000
        })

    }

   

    //Remove

    function onRemove(e){
        let getConfirm = confirm('Are you sure?');

        if(getConfirm){
            let REMOVE_ID = e.getAttribute('data-id');
            console.log(REMOVE_ID);

            let removeIndex = bookArr.findIndex(b=>{
                return b.bookId == REMOVE_ID;
            });

            bookArr.splice(removeIndex,1);

               localStorage.setItem("bookArr", JSON.stringify(bookArr)) 

            createTable(bookArr);
            bookForm.reset()

            Swal.fire({
            title: `Do you want to remove item with sr.no ${REMOVE_ID}?`,
            showDenyButton: true,
            showCancelButton: false,
            confirmButtonText: "Remove",
            denyButtonText: `Don't remove`
        })
        }
        
    }

 bookForm.addEventListener('submit', onAdd)

// Edit Functionality

let editId;

function onEdit(element) {

    editId = element.getAttribute('data-id');

    let getObj = bookArr.find(book => {
        return book.bookId == editId;
    });

    if (!getObj) return;

    bookNameControl.value = getObj.bookName;
    bookAuthorControl.value = getObj.bookAuthor;
    bookPriceControl.value = getObj.bookPrice;
    bookQuantityControl.value = getObj.bookQuantity;
    bookCategoryControl.value = getObj.bookCategory;

    Addbtncontrol.classList.add("d-none");
    updatebtn.classList.remove("d-none");
}


// Update Functionality

function onUpdate() {

    let getIndex = bookArr.findIndex(book => {
        return book.bookId == editId;
    });

    if (getIndex === -1) return;

    let updateObj = {

        bookId: editId,
        bookName: bookNameControl.value.trim(),
        bookAuthor: bookAuthorControl.value.trim(),
        bookPrice: Number(bookPriceControl.value),
        bookQuantity: Number(bookQuantityControl.value),
        bookCategory: bookCategoryControl.value

    };

    bookArr[getIndex] = updateObj;

    localStorage.setItem("bookArr", JSON.stringify(bookArr));

    createTable(bookArr);

    bookForm.reset();

    Addbtncontrol.classList.remove("d-none");
    updatebtn.classList.add("d-none");

    editId = null;

    Swal.fire({
        title: "Book updated successfully!",
        icon: "success",
        timer: 3000
    });
}

updatebtn.addEventListener('click', onUpdate);