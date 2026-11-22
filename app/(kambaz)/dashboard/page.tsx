"use client";
import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import * as client from "../courses/client";
import { useAccountContext } from "../account/AccountContext";

type Course = {
  _id: string;
  name: string;
  description: string;
  image: string;
};

const emptyCourse: Course = {
  _id: "0",
  name: "New Course",
  description: "New Description",
  image: "/images/reactjs.jpg",
};

export default function Dashboard() {
  const { currentUser } = useAccountContext();
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledIds, setEnrolledIds] = useState<Set<string>>(new Set());
  const [course, setCourse] = useState<Course>(emptyCourse);
  const [showAllCourses, setShowAllCourses] = useState(false);

  async function loadCourses() {
    try {
      const all = await client.fetchAllCourses();
      let myIds = new Set<string>();
      if (currentUser) {
        const mine = await client.findMyCourses();
        myIds = new Set(mine.map((c: Course) => c._id));
      }
      setEnrolledIds(myIds);
      if (currentUser && !showAllCourses) {
        setCourses(all.filter((c: Course) => myIds.has(c._id)));
      } else {
        setCourses(all);
      }
    } catch {
      setCourses([]);
    }
  }

  useEffect(() => {
    void loadCourses();
  }, [currentUser, showAllCourses]);

  async function addCourse() {
    try {
      await client.createCourse(course);
      await loadCourses();
    } catch {
      /* companion server may be down */
    }
  }

  async function updateCourse() {
    await client.updateCourse(course);
    await loadCourses();
  }

  async function deleteCourse(courseId: string) {
    await client.deleteCourse(courseId);
    await loadCourses();
  }

  async function onEnrollToggle(courseId: string) {
    if (!currentUser) return;
    if (enrolledIds.has(courseId)) {
      await client.unenrollFromCourse(currentUser._id, courseId);
    } else {
      await client.enrollIntoCourse(currentUser._id, courseId);
    }
    await loadCourses();
  }

  return (
    <div id="wd-dashboard">
      <div className="flex items-center justify-between">
        <h1 id="wd-dashboard-title">Dashboard</h1>
        {currentUser && (
          <button
            type="button"
            id="wd-enrollments-toggle"
            className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
            onClick={() => setShowAllCourses(!showAllCourses)}
          >
            Enrollments
          </button>
        )}
      </div>
      <hr />
      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={addCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={updateCourse}
        >
          Update
        </button>
      </h5>
      <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.name}
        onChange={(e) => setCourse({ ...course, name: e.target.value })}
        id="wd-course-name"
      />
      <textarea
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        rows={3}
        value={course.description}
        onChange={(e) => setCourse({ ...course, description: e.target.value })}
        id="wd-course-description"
      />
      <hr />
      <h2 id="wd-dashboard-published">Published Courses ({courses.length})</h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {courses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            onEdit={() => setCourse(c)}
            onDelete={() => deleteCourse(c._id)}
            enrolled={currentUser ? enrolledIds.has(c._id) : undefined}
            onEnrollToggle={currentUser ? () => onEnrollToggle(c._id) : undefined}
          />
        ))}
      </div>
    </div>
  );
}