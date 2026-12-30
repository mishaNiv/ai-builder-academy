import { course, lessons } from "@/content/course";

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <p className="text-sm font-semibold text-indigo-700">Your learning</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">Learner dashboard</h1>
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-6 sm:flex-row">
          <div>
            <p className="text-sm text-slate-500">Course 1</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-950">{course.title}</h2>
            <p className="mt-3 max-w-2xl text-slate-600">{course.description}</p>
          </div>
          <div className="min-w-44 rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Progress</p>
            <p className="mt-1 text-3xl font-semibold text-slate-950">0%</p>
          </div>
        </div>
        <a className="mt-6 inline-flex rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white" href={`/courses/${course.slug}/lessons/${lessons[0].slug}`}>
          Start course
        </a>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-950">Lessons</h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {lessons.map((lesson, index) => (
            <a className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50" href={`/courses/${course.slug}/lessons/${lesson.slug}`} key={lesson.slug}>
              <div>
                <p className="text-sm text-slate-500">Lesson {index + 1}</p>
                <p className="mt-1 font-semibold text-slate-950">{lesson.title}</p>
              </div>
              <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
