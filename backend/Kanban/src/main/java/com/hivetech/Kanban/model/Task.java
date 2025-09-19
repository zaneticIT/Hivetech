package com.hivetech.Kanban.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class Task {

    private int id;
    private String title;
    private boolean completed;
}
