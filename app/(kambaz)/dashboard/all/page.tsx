"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import * as client from "../../courses/client";
import { useAccountContext } from "../../account/AccountContext";
import type { Course } from "../../store/coursesStore";

export default function AllCourses() {
  const { currentUser } = useAccountContext();
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledIds, setEnrolledIds] = useState<string[]>([]);

  const reload = async () => {
    const all = await client.fetchAllCourses();
    setCourses(all);
    if (currentUser) {
      const mine = await client.findMyCourses();
      setEnrolledIds(mine.map((c: Course) => c._id));
    }
  };

  useEffect(() => {
    void reload();
  }, [currentUser]);

  const onEnrollToggle = async (courseId: string, enrolled: boolean) => {
    if (!currentUser) return;
    if (enrolled) {
      await client.unenrollFromCourse(currentUser._id, courseId);
    } else {
      await client.enrollIntoCourse(currentUser._id, courseId);
    }
    await reload();
  };

  return (
    <div id="wd-all-courses">
      <div className="flex items-center justify-between">
        <h1>All Courses</h1>
        <Link href="/dashboard" className="text-blue-600 no-underline">
          Back to Dashboard
        </Link>
      </div>
      <hr />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {courses.map((c) => {
          const enrolled = enrolledIds.includes(c._id);
          return (
            <div
              key={c._id}
              className="w-[300px] max-w-full overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm"
            >
              <Image
                src={c.image}
                width={300}
                height={160}
                alt={c.name}
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <h5 className="m-0 mb-2 truncate text-lg font-semibold">
                  {c.name}
                </h5>
                <p className="m-0 mb-3 h-[80px] overflow-hidden text-sm text-neutral-600">
                  {c.description}
                </p>
                <button
                  type="button"
                  id={enrolled ? "wd-unenroll-click" : "wd-enroll-click"}
                  className={
                    enrolled
                      ? "rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
                      : "rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white"
                  }
                  onClick={() => onEnrollToggle(c._id, enrolled)}
                >
                  {enrolled ? "Unenroll" : "Enroll"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}