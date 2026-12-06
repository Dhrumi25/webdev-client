"use client";
import * as client from "../../client";
import { useModulesStore, type CourseModule } from "../../../store/modulesStore";
import ModuleControlButtons from "./ModuleControlButtons";
import Lesson from "./Lesson";
import { useAccountContext } from "../../../account/AccountContext";

export default function Module({ module }: { module: CourseModule }) {
  const updateModuleInStore = useModulesStore((state) => state.updateModule);
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";

  const onUpdateModule = async (updated: CourseModule) => {
    const saved = await client.updateModule(updated);
    updateModuleInStore(saved);
  };

  return (
    <li className="wd-module mb-5 overflow-hidden border border-neutral-400 p-0 text-xl">
      <div className="wd-title flex items-center justify-between bg-neutral-200 p-3 ps-2">
        {module.editing && isFaculty ? (
          <input
            className="w-1/2 rounded border border-neutral-300 px-2 py-1 text-base"
            defaultValue={module.name}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onUpdateModule({
                  ...module,
                  name: (e.target as HTMLInputElement).value,
                  editing: false,
                });
              }
            }}
          />
        ) : (
          <span>{module.name}</span>
        )}
        {isFaculty && <ModuleControlButtons moduleId={module._id} />}
      </div>
      <ul className="wd-lessons m-0 list-none p-0">
        {module.lessons?.map((lesson) => (
          <Lesson key={lesson._id} title={lesson.name} />
        ))}
      </ul>
    </li>
  );
}