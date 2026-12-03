export default function Welcome() {
  return (
    <section className="pt-8 pb-10 flex flex-col gap-4">
      <h1 className="preset-2-light-mobile flex flex-col gap-2 text-blue-900">
        Welcome to the
        <strong className="preset-2-medium-mobile">Frontend Quiz!</strong>
      </h1>
      <p className="preset-5-mobile text-grey-500">
        Pick a subject to get started.
      </p>
    </section>
  );
}
