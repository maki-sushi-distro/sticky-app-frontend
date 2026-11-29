# React Props & Child Components Guide

In React, UIs are built by combining small, reusable **components**. **Props** (short for *properties*) and **child components** are the primary ways components share data, structure layouts, and communicate with each other.

---

## 1. What Are Props?

Props are inputs passed from a **parent component** to a **child component**—similar to arguments passed to a function.

### Basic Example

```jsx
// Child component
function NoteCard(props) {
  return (
    <div className="note-card">
      <h3>{props.title}</h3>
      <p>{props.content}</p>
    </div>
  );
}

// Parent component
function App() {
  return (
    <div>
      <NoteCard title="Groceries" content="Milk, Eggs, Bread" />
      <NoteCard title="Reminder" content="Call Alex at 5 PM" />
    </div>
  );
}
```

### Key Rule: Props Are Read-Only

A child component must **never modify** its own `props`. Props flow **one way** (parent → child). If data needs to change, the parent manages it with state and passes updated props down.

---

## 2. Destructuring Props & Default Values

Instead of writing `props.title` and `props.content` repeatedly, destructure them directly in the function parameters:

```jsx
function NoteCard({ title, content, color = "yellow" }) {
  return (
    <div className="note-card" style={{ backgroundColor: color }}>
      <h3>{title}</h3>
      <p>{content}</p>
    </div>
  );
}
```

Here, `color = "yellow"` provides a **default value** if the parent does not pass a `color` prop:

```jsx
<NoteCard title="Quick Note" content="Uses default yellow" />
<NoteCard title="Urgent" content="Uses custom color" color="pink" />
```

---

## 3. Passing Different Data Types as Props

Strings can use quotes (`title="Hello"`), while numbers, booleans, arrays, objects, and functions use curly braces `{}`:

```jsx
<NoteCard
  title="Meeting"
  priority={1}
  isPinned={true}
  tags={["work", "today"]}
  author={{ name: "Sam" }}
/>
```

> **Tip:** For boolean props that are `true`, you can use shorthand: `<NoteCard isPinned />`.

---

## 4. Child Components & Composition

A parent component can render other components inside its JSX to break a complex UI into smaller pieces.

```jsx
function NoteHeader({ title }) {
  return <h3 className="note-header">{title}</h3>;
}

function NoteBody({ content }) {
  return <p className="note-body">{content}</p>;
}

function NoteCard({ title, content }) {
  return (
    <div className="note-card">
      <NoteHeader title={title} />
      <NoteBody content={content} />
    </div>
  );
}
```

---

## 5. The Special `children` Prop

Sometimes you want a wrapper or layout component (like a card, modal, or container) without knowing in advance what content will go inside it. React automatically passes anything nested between a component's opening and closing tags as the `children` prop.

```jsx
// Wrapper component
function Card({ children }) {
  return <div className="card">{children}</div>;
}

// Parent using the wrapper
function App() {
  return (
    <Card>
      <h3>Sticky Note</h3>
      <p>Anything inside the tags becomes `children`.</p>
      <button>Save</button>
    </Card>
  );
}
```

You can also mix normal props and `children`:

```jsx
function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="card-content">{children}</div>
    </div>
  );
}

// Usage
<Card title="To-Do">
  <ul>
    <li>Learn props</li>
    <li>Build a note app</li>
  </ul>
</Card>
```

---

## 6. Child-to-Parent Communication (Callback Props)

Because data only flows down via props, a child communicates back to its parent by calling a **function prop** passed down by the parent.

```jsx
import { useState } from "react";

// Child component receives `onDelete` callback
function NoteItem({ id, text, onDelete }) {
  return (
    <li>
      <span>{text}</span>
      <button onClick={() => onDelete(id)}>Delete</button>
    </li>
  );
}

// Parent component owns the state and passes the handler
function NoteList() {
  const [notes, setNotes] = useState([
    { id: 1, text: "Buy coffee" },
    { id: 2, text: "Read React docs" },
  ]);

  function handleDelete(noteId) {
    setNotes(notes.filter((note) => note.id !== noteId));
  }

  return (
    <ul>
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          id={note.id}
          text={note.text}
          onDelete={handleDelete}
        />
      ))}
    </ul>
  );
}
```

Notice the `key={note.id}` prop when rendering a list of child components—React uses `key` to track which items changed, were added, or were removed.

---

## 7. Quick Summary

| Concept | Purpose | Example |
| :--- | :--- | :--- |
| **Props** | Pass data from parent to child | `<Note title="Hi" />` |
| **Destructuring** | Cleanly read props + set defaults | `function Note({ title = "Untitled" })` |
| **`children` prop** | Pass nested JSX into a wrapper component | `<Card><p>Content</p></Card>` |
| **Callback props** | Let child components trigger actions in parent | `<Note onDelete={handleDelete} />` |
| **`key` prop** | Uniquely identify child items in a list | `<Note key={note.id} />` |
