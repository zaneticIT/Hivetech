package com.hivetech.Kanban.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.hivetech.Kanban.dto.TaskDTO;
import com.hivetech.Kanban.service.KanbanService;

import lombok.NoArgsConstructor;

@RestController
@NoArgsConstructor
@RequestMapping(value = "/todos")
public class KanbanController {

    @Autowired
    private KanbanService service;

    @GetMapping
    public ResponseEntity<List<TaskDTO>> getTasks(
            @RequestParam(required = true, defaultValue = "12", value = "_limit") Integer limit) {
        return ResponseEntity.ok(service.getTasks());
    }

    @PostMapping
    public ResponseEntity<TaskDTO> createTask(@RequestBody TaskDTO dto) {
        return ResponseEntity.ok(service.createTask(dto));
    }

    @GetMapping(value = "/{id}")
    public ResponseEntity<TaskDTO> getTask(@PathVariable int id) {
        return ResponseEntity.ok(service.getTask(id));
    }

    @PutMapping(value = "/{id}")
    public ResponseEntity<TaskDTO> updateTask(@RequestBody TaskDTO dto) {
        return ResponseEntity.ok(service.updateTask(dto));
    }

    @DeleteMapping(value = "/{id}")
    public ResponseEntity<?> removeTask(@PathVariable int id) {
        service.removeTask(id);
        return ResponseEntity.ok("{deleted : " + (service.removeTask(id)) + "}");
    }

}
