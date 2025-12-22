package com.library.service;
import com.library.entity.*;
import com.library.repository.*;
import com.library.service.*;
import com.library.controller.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BookService {
    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private ActivityLogService activityLogService;

    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    public Book getBook(Long id) {
        return bookRepository.findById(id).orElse(null);
    }

    public Book saveBook(Book book) {
        boolean isNew = (book.getId() == null);
        if (book.getCoverUrl() == null || book.getCoverUrl().isEmpty()) {
            book.setCoverUrl(
                    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/600px-No_image_available.svg.png");
        }
        Book savedBook = bookRepository.save(book);

        String action = isNew ? "CREATED" : "UPDATED";
        activityLogService.logActivity(action, "Book", "Book: " + savedBook.getTitle());

        return savedBook;
    }

    public void deleteBook(Long id) {
        bookRepository.deleteById(id);
        activityLogService.logActivity("DELETED", "Book", "Deleted book ID: " + id);
    }
}
