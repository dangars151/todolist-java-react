package com.example.todo;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TodoService {

    private final TodoRepository repository;

    public TodoService(TodoRepository repository) {
        this.repository = repository;
    }

    public List<Todo> findAll() {
        return repository.findAll();
    }

    public Todo create(String title, String startDate, String endDate) {
        Todo todo = new Todo();
        todo.setTitle(title);
        todo.setStartDate(startDate);
        todo.setEndDate(endDate);
        return repository.save(todo);
    }

    public Todo update(Long id, String title, boolean done, String startDate, String endDate) {
        Todo todo = repository.findById(id)
            .orElseThrow(() -> new TodoNotFoundException(id));
        todo.update(title, done, startDate, endDate);
        return repository.save(todo);
    }

    public Todo toggle(Long id) {
        Todo todo = repository.findById(id)
            .orElseThrow(() -> new TodoNotFoundException(id));
        todo.setDone(!todo.isDone());
        return repository.save(todo);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new TodoNotFoundException(id);
        }
        repository.deleteById(id);
    }
}
