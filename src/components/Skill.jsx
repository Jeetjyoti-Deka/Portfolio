/* eslint-disable react/prop-types */
import { cn } from "@/lib/utils";
import Badge from "./Badge";

const Skill = ({
  skill,
  isActive,
  setActive,
  isDragging,
  dropRef,
  dragRef,
}) => {
  return (
    <div
      ref={dragRef}
      onClick={() => setActive(skill)}
      className={cn("select-none relative", {
        "opacity-50": isDragging,
      })}
    >
      <div className="relative" ref={dropRef}>
        <Badge isActive={isActive} value={skill} />
      </div>
    </div>
  );
};
export default Skill;
