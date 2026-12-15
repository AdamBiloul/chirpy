import { Field } from "./Field";
import { useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => void;
}

export function NewPostForm({ onCreate }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length;

  const counterClass =
    remaining < 0
      ? "is-over"
      : remaining < 20
        ? "is-warning"
        : "";

  function publish() {

    const res = PostSchema.safeParse({ content });

    if (!res.success) {
      setError(res.error.issues[0].message);
      return;
    }

    onCreate(res.data.content);
    setContent("");
    setError(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    publish();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();

      if (!e.repeat && !e.nativeEvent.isComposing) {
        publish();
      }
    }
  }

  return (
    <form
      className="post-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <Field
        id="content"
        label="Votre message"
        hint={MAX_POST_LENGTH + " caractères maximum"}
        error={error}
      >
        <textarea
          id="content"
          onKeyDown={handleKeyDown}
          placeholder="Quoi de neuf, Adam ?"
          value={content}
          aria-invalid={error !== null}
          aria-describedby={
            error ? "content-hint content-error" : "content-hint"
          }
          onChange={(e) => {
            setContent(e.target.value);
            setError(null);
          }}
        />
      </Field>

      <div className="post-form__footer">
        <span className={`post-form__counter ${counterClass}`}>
          {remaining} caractères restants
        </span>

        <button
          type="submit"
          className="btn btn--primary"
          disabled={content.trim().length === 0}
        >
          Poster
        </button>
      </div>
    </form>
  );
}