package com.hivetech.Kanban.service.mapper;

import org.mapstruct.Mapper;

import com.hivetech.Kanban.dto.TaskDTO;
import com.hivetech.Kanban.model.Task;

@Mapper(componentModel = "spring")
public abstract class TaskMapper {

    public abstract TaskDTO toDTO(Task task);

    public abstract Task toEntity(TaskDTO dto);

}
