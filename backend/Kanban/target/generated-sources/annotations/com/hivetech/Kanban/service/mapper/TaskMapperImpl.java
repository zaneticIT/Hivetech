package com.hivetech.Kanban.service.mapper;

import com.hivetech.Kanban.dto.TaskDTO;
import com.hivetech.Kanban.model.Task;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-09-19T00:53:36+0200",
    comments = "version: 1.6.3, compiler: Eclipse JDT (IDE) 3.43.0.v20250819-1513, environment: Java 21.0.8 (Eclipse Adoptium)"
)
@Component
public class TaskMapperImpl extends TaskMapper {

    @Override
    public TaskDTO toDTO(Task task) {
        if ( task == null ) {
            return null;
        }

        int id = 0;
        String title = null;
        boolean completed = false;

        id = task.getId();
        title = task.getTitle();
        completed = task.isCompleted();

        TaskDTO taskDTO = new TaskDTO( id, title, completed );

        return taskDTO;
    }

    @Override
    public Task toEntity(TaskDTO dto) {
        if ( dto == null ) {
            return null;
        }

        boolean completed = false;
        int id = 0;
        String title = null;

        completed = dto.completed();
        id = dto.id();
        title = dto.title();

        Task task = new Task( id, title, completed );

        return task;
    }
}
