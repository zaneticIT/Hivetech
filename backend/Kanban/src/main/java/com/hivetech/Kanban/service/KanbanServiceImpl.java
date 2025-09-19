package com.hivetech.Kanban.service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hivetech.Kanban.dto.TaskDTO;
import com.hivetech.Kanban.factory.TaskFactory;
import com.hivetech.Kanban.model.Task;
import com.hivetech.Kanban.service.mapper.TaskMapper;

@Service
public class KanbanServiceImpl implements KanbanService {

    @Autowired
    private TaskFactory taskGiver;

    @Autowired
    private TaskMapper mapper;

    private List<Task> generateTasks() {
        List<Task> tasks = new ArrayList<>();
        tasks.add(taskGiver.createTask(1, "Write documentation", false));
        tasks.add(taskGiver.createTask(2, "Fix login bug", false));
        tasks.add(taskGiver.createTask(3, "Implement search feature", false));
        tasks.add(taskGiver.createTask(4, "Review pull request", false));
        tasks.add(taskGiver.createTask(5, "Update dependencies", false));
        tasks.add(taskGiver.createTask(6, "Refactor user service", false));
        tasks.add(taskGiver.createTask(7, "Prepare meeting agenda", false));
        tasks.add(taskGiver.createTask(8, "Optimize database queries", false));
        tasks.add(taskGiver.createTask(9, "Design landing page", false));
        tasks.add(taskGiver.createTask(10, "Test payment integration", false));
        tasks.add(taskGiver.createTask(11, "Deploy to staging server", false));
        tasks.add(taskGiver.createTask(12, "Write unit tests", false));
        tasks.add(taskGiver.createTask(13, "Conduct code review", false));
        tasks.add(taskGiver.createTask(14, "Fix CSS layout issues", false));
        tasks.add(taskGiver.createTask(15, "Document API endpoints", false));
        tasks.add(taskGiver.createTask(16, "Update project roadmap", false));
        tasks.add(taskGiver.createTask(17, "Schedule team retrospective", false));
        tasks.add(taskGiver.createTask(18, "Clean up old branches", false));

        return tasks;
    }

    @Override
    public List<TaskDTO> getTasks() {
        List<TaskDTO> dtos = new ArrayList<>();
        if (tasks.isEmpty()) {
            tasks.addAll(generateTasks());
        }

        for (Task task : tasks) {
            dtos.add(mapper.toDTO(task));
        }
        return dtos;
    }

    @Override
    public TaskDTO createTask(TaskDTO task) {

        Task entity = taskGiver.createTask(getNextId(), task.title(), task.completed());
        tasks.add(entity);
        return mapper.toDTO(entity);
    }

    @Override
    public TaskDTO getTask(int id) {
        for (Task task : tasks) {
            if (task.getId() == id) {
                return mapper.toDTO(task);
            }
        }
        return null;
    }

    @Override
    public TaskDTO updateTask(TaskDTO task) {
        Task temp = mapper.toEntity(task);
        tasks.stream().map(t -> {
            if (t.getId() == task.id()) {
                t.setCompleted(task.completed());
                t.setTitle(task.title());
            }
            return t;
        }).collect(Collectors.toList());
        return mapper.toDTO(temp);
    }

    @Override
    public boolean removeTask(int id) {
        TaskDTO temp = getTask(id);
        Task task = mapper.toEntity(temp);
        return tasks.removeIf(t -> t.getId() == id);
    }

    private int getNextId() {
        return tasks.stream()
                .mapToInt(Task::getId)
                .max()
                .orElse(0) + 1;
    }
}