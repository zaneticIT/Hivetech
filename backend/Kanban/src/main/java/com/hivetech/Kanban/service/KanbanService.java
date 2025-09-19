package com.hivetech.Kanban.service;

import java.util.ArrayList;
import java.util.List;

import com.hivetech.Kanban.dto.TaskDTO;
import com.hivetech.Kanban.model.Task;

public interface KanbanService {

    public List<Task> tasks = new ArrayList<>();

    public List<TaskDTO> getTasks();

    public TaskDTO getTask(int id);

    public TaskDTO createTask(TaskDTO task);

    public TaskDTO updateTask(TaskDTO task);

    public boolean removeTask(int id);

}
