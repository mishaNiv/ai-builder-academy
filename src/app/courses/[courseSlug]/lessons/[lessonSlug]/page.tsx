import { notFound } from "next/navigation";
import { course, lessons } from "@/content/course";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ courseSlug: course.slug, lessonSlug: lesson.slug }));
}

export default async function LessonPage({ params }: { params: Promise<{ courseSlug: string; lessonSlug: string }> }) {
  const { courseSlug, lessonSlug } = await params;
  if (courseSlug !== course.slug) notFound();
  const index = lessons.findIndex((lesson) => lesson.slug === lessonSlug);
  if (index === -1) notFound();
  const lesson = lessons[index];
  const previous = index > 0 ? lessons[index - 1] : null;
  const next = index < lessons.length - 1 ? lessons[index + 1] : null;

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-6 py-10 lg:grid-cols-[240px_minmax(0,720px)_220px]">
      <aside className="hidden lg:block">
        <p className="text-sm font-semibold text-slate-500">Course</p>
        <p className="mt-2 text-sm font-medium text-slate-950">{course.title}</p>
      </aside>
      <article>
        <p className="text-sm font-semibold text-indigo-700">Lesson {index + 1} of {lessons.length}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">{lesson.title}</h1>
        <p className="mt-4 text-lg text-slate-600">{lesson.summary}</p>
        <div className="mt-10 space-y-10">
          {lesson.sections.map((section) => (
            <section id={section.id} key={section.id}>
              <h2 className="text-2xl font-semibold text-slate-950">{section.title}</h2>
              <p className="mt-3 leading-7 text-slate-700">{section.body}</p>
            </section>
          ))}
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-slate-200 pt-6">
          {previous ? <a className="text-slate-700" href={`/courses/${course.slug}/lessons/${previous.slug}`}>← Previous</a> : <span />}
          {next ? <a className="rounded-lg bg-slate-950 px-4 py-3 font-semibold text-white" href={`/courses/${course.slug}/lessons/${next.slug}`}>Next lesson →</a> : <button className="rounded-lg bg-indigo-700 px-4 py-3 font-semibold text-white">Mark course complete</button>}
        </div>
      </article>
      <aside className="h-fit rounded-xl border border-slate-200 p-4">
        <p className="font-semibold text-slate-950">AI tutor</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">Ask a question grounded in this course.</p>
        <a className="mt-4 block text-sm font-semibold text-indigo-700" href="/tutor">Open tutor</a>
      </aside>
    </main>
  );
}
