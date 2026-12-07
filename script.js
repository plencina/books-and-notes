document.addEventListener('DOMContentLoaded', () => {
    const createBookButton = document.getElementById('createBookButton')
    const closeBookButton = document.getElementById('closeBook')
    const beforePageButton = document.getElementById('beforePage')
    const nextPageButton = document.getElementById('nextPage')
    const savePagesButton = document.getElementById('savePages')
    const deleteButton = document.getElementById('delete')
    const pageNumber = document.getElementById('pageNumber')

    pageNumber.addEventListener('change', (event) => {
        setPages(event.target.value)
    })

    beforePageButton.addEventListener('click', () => {
        setPages(Number(document.getElementById('pageLeftNumber').innerText - 1))
    })

    nextPageButton.addEventListener('click', () => {
        setPages(Number(document.getElementById('pageRightNumber').innerText))
    })

    savePagesButton.addEventListener('click', savePages)
    deleteButton.addEventListener('click', deleteBook)

    closeBookButton.addEventListener('click', () => {
        viewBook(false)
        clearPages()
    })

    createBookButton.addEventListener('click', () => {
        const title = document.getElementById('createBookInput').value
        const _book = book(title)
        createBook(_book)
        appendBook(_book)
    })
    loadBooks()
})

const appendBook = (book) => {
    const root = document.getElementById('root')
    const div = document.createElement('div')
    div.setAttribute('class', 'book')
    div.setAttribute('id', book.id)
    div.addEventListener('click', () => {
        viewBook(true, book.id)
    })
    const p = document.createElement('p')
    p.innerText = book.title
    div.appendChild(p)
    root.appendChild(div)
}

const viewBook = (boolean, id) => {
    const bookViewer = document.getElementById('bookViewer')
    document.getElementById('bookId').innerText = id
    boolean && setPages()
    if (boolean) {
        bookViewer.classList.add('visible')
    } else {
        bookViewer.classList.remove('visible')
    }
}

function clearPages() {
    document.getElementById('pageLeftText').value = ''
    document.getElementById('pageRightText').value = ''
}

function setPages(page = 0) {
    const left = page ? Number(page) : 0
    const right = page ? Number(page) + 1 : 1
    const bookId = document.getElementById('bookId').innerText
    const book = getBooks().find(element => element.id == bookId)
    const pageLeftText = book.pages.find(_page => _page.number == left)
    const pageRightText = book.pages.find(_page => _page.number == right)
    document.getElementById('pageLeftNumber').innerText = left
    document.getElementById('pageRightNumber').innerText = right
    document.getElementById('pageLeftText').value = pageLeftText ? pageLeftText.text : ''
    document.getElementById('pageRightText').value = pageRightText ? pageRightText.text : ''
}

function savePages() {
    const bookId = document.getElementById('bookId').innerText
    const _pageLeftText = document.getElementById('pageLeftText').value || ''
    const _pageRightText = document.getElementById('pageRightText').value || ''
    const pageLeftNumber = document.getElementById('pageLeftNumber').innerText
    const pageRightNumber = document.getElementById('pageRightNumber').innerText

    const books = getBooks()
    const _book = books.find(element => element.id == bookId)

    const pageLeft = _book.pages.find(page => page.number == Number(pageLeftNumber))
    const pageRight = _book.pages.find(page => page.number == Number(pageRightNumber))

    if (_pageLeftText.length > 3) {
        if (pageLeft) {
            pageLeft.text = _pageLeftText
        } else {
            const pageLeft = page(Number(pageLeftNumber), _pageLeftText)
            _book.pages.push(pageLeft)
        }
    } else {
        if (pageLeft) {
            updatedPages = _book.pages.slice(0, _book.pages.indexOf(pageLeft))
                .concat(_book.pages.slice(_book.pages.indexOf(pageLeft) + 1))
            _book.pages = updatedPages
        }
    }

    if (_pageRightText.length > 3) {
        console.log('es mayor que tres')
        if (pageRight) {
            pageRight.text = _pageRightText
        } else {
            const pageRight = page(Number(pageRightNumber), _pageRightText)
            _book.pages.push(pageRight)
        }
    } else {
        console.log('no es mayor que tres')
        if (pageRight) {
            updatedPages = _book.pages.slice(0, _book.pages.indexOf(pageRight))
                .concat(_book.pages.slice(_book.pages.indexOf(pageRight) + 1))
            _book.pages = updatedPages
        }
    }

    localStorage.setItem('books', JSON.stringify(books))
    console.log('guardado con exito')
}

function loadBooks() {
    const books = getBooks()
    books.forEach(book => appendBook(book))
}

function clearRender() {
    document.getElementById('root').replaceChildren()
}

function getBooks() {
    const books = localStorage.getItem('books')
    return JSON.parse(books) || []
}

function createBook(book) {
    const books = getBooks()
    books.push(book)
    localStorage.setItem('books', JSON.stringify(books))
}

function deleteBook() {
    const confirmResult = confirm('Confirmar eliminar libro')
    if (!confirmResult) return
    const id = document.getElementById('bookId').innerText
    const books = getBooks()
    const result = books.filter(book => book.id != id)
    localStorage.setItem('books', JSON.stringify(result))
    viewBook(false)
    clearRender()
    loadBooks()
}

function book(title) {
    return {
        id: Date.now(),
        title,
        reading: 0,
        pages: []
    }
}

function page(number, text) {
    return {
        id: Date.now(),
        number: number,
        text: text
    }
}