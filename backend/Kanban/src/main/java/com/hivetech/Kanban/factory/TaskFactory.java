package com.hivetech.Kanban.factory;

import org.springframework.stereotype.Service;

import com.hivetech.Kanban.model.Task;

@Service
public class TaskFactory {

    public Task createTask(int id, String title, boolean completed) {
        return new Task(id, title, completed);
    }
}
