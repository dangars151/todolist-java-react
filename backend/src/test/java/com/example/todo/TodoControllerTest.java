package com.example.todo;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Map;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(TodoController.class)
class TodoControllerTest {

    @Autowired
    MockMvc mockMvc;

    @MockBean
    TodoService service;

    @Autowired
    ObjectMapper objectMapper;

    @Test
    void getAll_returnsEmptyList() throws Exception {
        when(service.findAll()).thenReturn(List.of());
        mockMvc.perform(get("/api/todos"))
            .andExpect(status().isOk())
            .andExpect(content().json("[]"));
    }

    @Test
    void create_returns201WithTodo() throws Exception {
        Todo todo = new Todo();
        todo.setId(1L);
        todo.setTitle("Buy groceries");

        when(service.create("Buy groceries", null, null)).thenReturn(todo);

        mockMvc.perform(post("/api/todos")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("title", "Buy groceries"))))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.title").value("Buy groceries"))
            .andExpect(jsonPath("$.done").value(false));
    }

    @Test
    void update_returnsUpdatedTodo() throws Exception {
        Todo todo = new Todo();
        todo.setId(1L);
        todo.setTitle("Buy groceries");
        todo.setDone(true);

        when(service.update(1L, "Buy groceries", true, null, null)).thenReturn(todo);

        mockMvc.perform(put("/api/todos/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("title", "Buy groceries", "done", "true"))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.done").value(true));
    }

    @Test
    void delete_returns204() throws Exception {
        doNothing().when(service).delete(1L);
        mockMvc.perform(delete("/api/todos/1"))
            .andExpect(status().isNoContent());
    }
}
