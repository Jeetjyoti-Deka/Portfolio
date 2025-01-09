import { getSkillIndex } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import { useDrag, useDrop } from "react-dnd";

/* eslint-disable react/prop-types */
const DragAndDropWrapper = ({ skill, children, skills, setSkills }) => {
  const [draggedSkillIndex, setDraggedSkillIndex] = useState(null);
  const [droppedSkillIndex, setDroppedSkillIndex] = useState(null);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: "SKILL",
    item: {
      name: skill,
    },
    end: (item, monitor) => {
      setDraggedSkillIndex(getSkillIndex(item.name, skills));
      if (monitor.didDrop()) {
        setDroppedSkillIndex(
          getSkillIndex(monitor.getDropResult().name, skills)
        );
      }
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const [, drop] = useDrop(() => ({
    accept: "SKILL",
    drop: () => {
      return {
        name: skill,
      };
    },
  }));

  useEffect(() => {
    setSkills((prevSkills) => {
      const updatedSkills = [...prevSkills];
      if (draggedSkillIndex !== null && droppedSkillIndex !== null) {
        [updatedSkills[draggedSkillIndex], updatedSkills[droppedSkillIndex]] = [
          updatedSkills[droppedSkillIndex],
          updatedSkills[draggedSkillIndex],
        ];

        setDraggedSkillIndex(null);
        setDroppedSkillIndex(null);
        return updatedSkills;
      } else {
        return updatedSkills;
      }
    });
  }, [draggedSkillIndex, droppedSkillIndex, setSkills]);
  return (
    <>
      {React.cloneElement(children, {
        isDragging,
        dragRef: drag,
        dropRef: drop,
      })}
    </>
  );
};
export default DragAndDropWrapper;
