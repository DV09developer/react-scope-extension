# React Scope Extension

A React scope management library designed to allow descendant components to access state, actions, and other exposed values from a parent scope without explicitly passing props through intermediate components.

> 🚧 **Project Status: Early Development**
>
> The core scope runtime and resolver are currently implemented and tested.
> The React `scopeExtension()` integration is still under development.

---

## 📌 Project Overview

React applications often require data or actions to be shared between a parent component and deeply nested descendants.

A traditional approach may require prop drilling:

```tsx
<Parent>
  <Layout data={data}>
    <Content data={data}>
      <Profile data={data} />
    </Content>
  </Layout>
</Parent>

The goal of this project is to provide an alternative API:

const Parent = scopeExtension((scope) => {
  scope.expose({
    user,
    logout,
  });

  return <Layout />;
});

const Profile = scopeExtension((parent) => {
  return <div>{parent.user.name}</div>;
});

The intermediate components do not need to know about the scope.

🎯 Project Goals

The library aims to provide:

Instance-based component scopes
Automatic scope resolution
Transparent propagation through normal React components
Independent scope instances
Reactive updates
Nested scope support
TypeScript type inference
A lightweight runtime
No React Context dependency
No React Fiber internals
🧱 Current Architecture

The project is intentionally divided into two major layers.

React Layer
     │
     ▼
scopeExtension()
     │
     ▼
Scope Runtime
     │
     ├── Scope
     │
     └── ScopeResolver

The core runtime should remain independent from React-specific implementation details.

📂 Project Structure

Current project structure:

react-scope-extension/
│
├── src/
│   │
│   ├── core/
│   │   ├── Scope.ts
│   │   ├── Scope.test.ts
│   │   │
│   │   ├── ScopeResolver.ts
│   │   └── ScopeResolver.test.ts
│   │
│   ├── react/
│   │   └── scopeExtension.tsx
│   │
│   ├── scopeExtension.test.tsx
│   │
│   ├── test-setup.ts
│   │
│   └── index.ts
│
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
└── README.md

Some React-layer files are currently placeholders/planned implementation points.

✅ Completed
1. Project Setup

The project is configured using:

npm
TypeScript
Vite
Vitest
React
React DOM
Testing Library

The project intentionally uses npm as its package manager.

2. TypeScript Configuration

TypeScript is configured with strict type checking.

Important configuration:

{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "declaration": true,
    "jsx": "react-jsx"
  }
}

The explicit:

"rootDir": "src"

is required for the current TypeScript configuration.

🔹 Core Scope

The Scope abstraction is the foundation of the library.

Conceptually:

Scope
 │
 ├── Identity
 │
 ├── Exposed values
 │
 └── Scope operations

The scope is intended to belong to a specific component instance rather than the component definition itself.

For example:

Parent Instance #1
      │
      └── Scope #1

Parent Instance #2
      │
      └── Scope #2

These scopes must remain independent.

🔹 Scope Tests

The core Scope implementation currently has:

5 tests
5 passed

The tests establish the initial behavior of the core scope abstraction.

🔹 ScopeResolver

A ScopeResolver has been introduced as a separate runtime abstraction.

Its responsibility is currently:

ScopeHandle → Scope

Example:

const resolver = new ScopeResolver();

const scope = createScope();

const handle = resolver.register(scope);

const resolvedScope = resolver.resolve(handle);

The resolver supports:

register(scope)
resolve(handle)
unregister(handle)
has(handle)
clear()

It also exposes the number of currently registered scopes:

resolver.size
🔹 ScopeResolver Tests

The resolver has tests covering:

Scope registration
Scope resolution
Scope unregistration
Unknown handles
Multiple scope instances
Scope isolation
Clearing registered scopes

The purpose is to establish a reliable runtime foundation before implementing React-specific behavior.

🧪 Testing Environment

Vitest is used as the test runner.

React tests use:

@testing-library/react
@testing-library/jest-dom
jsdom

Test setup:

import "@testing-library/jest-dom/vitest";

Run tests with:

npm run test:run

Run tests in watch mode:

npm run test
🧪 Current React Behavioral Tests

The initial behavioral contract for scopeExtension() has been created.

The tests currently describe three required behaviors:

1. Basic Scope Access

Expected API:

const Parent = scopeExtension((scope) => {
  const [count, setCount] = useState(0);

  scope.expose({
    count,
    increment: () => {
      setCount((value) => value + 1);
    },
  });

  return <Profile />;
});

Consumer:

const Profile = scopeExtension((parent) => {
  return (
    <>
      <span>{parent.count}</span>

      <button onClick={parent.increment}>
        Increment
      </button>
    </>
  );
});

Expected behavior:

Initial count → 0

Click increment

Updated count → 1
2. Transparent Propagation

The library should eventually support:

Parent
  │
  ▼
Layout
  │
  ▼
Content
  │
  ▼
Profile

where Layout and Content do not need to receive or forward scope props.

Example:

const Parent = scopeExtension((scope) => {
  scope.expose({
    name: "Divyesh",
  });

  return <Content />;
});

function Content() {
  return <Layout />;
}

function Layout() {
  return <Profile />;
}

const Profile = scopeExtension((parent) => {
  return <div>{parent.name}</div>;
});

Expected output:

Divyesh
3. Instance Isolation

Two instances of the same scope component must have independent scopes.

Conceptually:

Parent #1
  │
  └── Scope #1
       └── count: 1


Parent #2
  │
  └── Scope #2
       └── count: 0

Updating Parent #1 must not update Parent #2.

This is one of the fundamental requirements of the library.

🚧 Current Limitation

The actual scopeExtension() React implementation has not been completed yet.

Currently the tests intentionally fail with:

TypeError: scopeExtension is not a function

This is expected because the React integration has not been implemented.

The current test result therefore represents:

Core runtime
    ↓
Working

React API
    ↓
Behavior defined
    ↓
Implementation pending
🧠 The Main Technical Challenge

The biggest unsolved problem is:

How can a descendant React component determine the correct parent scope without Context, prop drilling, global mutable state, or React Fiber internals?

We need to establish this relationship:

React Consumer
      │
      ▼
   ScopeHandle
      │
      ▼
 ScopeResolver
      │
      ▼
 Parent Scope

while supporting:

Parent
  │
  ▼
Normal Component
  │
  ▼
Normal Component
  │
  ▼
Consumer

without requiring intermediate components to participate.

🚫 Explicitly Avoided Approaches

The project intentionally does not use:

React Context
<ScopeContext.Provider>

Context is not part of the architecture.

Prop Drilling

We do not want:

<Layout scope={scope}>
  <Content scope={scope}>
    <Profile scope={scope} />
  </Content>
</Layout>
Global Current Scope

We do not want:

let currentScope;

because this would create problems with multiple component instances and concurrent rendering.

React Fiber Internals

We do not want to depend on internal React implementation details such as:

fiber.return

or other private React internals.

The library should rely on supported APIs and its own runtime.

🗺️ Development Roadmap
Phase 1 — Core Runtime
Completed
 Project initialization
 npm setup
 TypeScript setup
 Vite setup
 Vitest setup
 Scope abstraction
 Scope tests
 ScopeResolver
 ScopeResolver tests
Phase 2 — React Scope Resolution
In Progress
 Determine React → Scope association
 Design scope resolution strategy
 Implement React adapter
 Implement scopeExtension()
 Connect ScopeResolver with React integration
Phase 3 — Basic React Behavior
 Basic scope consumption
 Scope exposure
 Reactive updates
 Transparent propagation
 Component lifecycle handling
Phase 4 — Instance Isolation
 Multiple parent instances
 Independent scopes
 Independent state
 Independent actions
 Cleanup on unmount
Phase 5 — Nested Scopes

Support:

Parent Scope
     │
     ▼
Child Scope
     │
     ▼
Consumer

Expected behavior:

Consumer
    ↓
nearest available scope

Tasks:

 Nested scope registration
 Parent/child relationships
 Nearest-scope resolution
 Nested scope tests
Phase 6 — TypeScript
 Infer exposed scope type
 Infer consumer scope type
 Validate scope.expose()
 Prevent invalid scope access
 Public type definitions
 Type-level tests

Target:

const Parent = scopeExtension((scope) => {
  scope.expose({
    user: {
      name: "Divyesh",
    },

    logout: () => {},
  });

  return <Profile />;
});

const Profile = scopeExtension((parent) => {
  parent.user.name; // string
  parent.logout();  // valid
});
🏗️ Target Architecture

The intended final architecture is:

                    React Application
                           │
                           ▼
                  scopeExtension()
                           │
                           ▼
                  React Scope Adapter
                           │
                           ▼
                    Scope Resolver
                           │
                           ▼
                    Scope Registry
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
           Scope #1     Scope #2     Scope #3
              │            │            │
              ▼            ▼            ▼
          Instance #1  Instance #2  Instance #3

The core runtime should remain independent from React wherever possible.

📦 Development Commands

Install dependencies:

npm install

Run development environment:

npm run dev

Run TypeScript validation:

npm run typecheck

Build the package:

npm run build

Run tests:

npm run test

Run tests once:

npm run test:run
📊 Current Project Status
Project Setup
████████████████████ 100%

Core Scope
████████████████████ 100%

Scope Tests
████████████████████ 100%

ScopeResolver
████████████████████ 100%

Resolver Tests
████████████████████ 100%

Public API Design
████████████████████ 100%

React Integration
░░░░░░░░░░░░░░░░░░░░   0%

Automatic Resolution
░░░░░░░░░░░░░░░░░░░░   0%

Instance Isolation
░░░░░░░░░░░░░░░░░░░░   0%

Nested Scopes
░░░░░░░░░░░░░░░░░░░░   0%

Production Hardening
░░░░░░░░░░░░░░░░░░░░   0%
🎯 Immediate Next Step

The next implementation milestone is:

React Component
      │
      ▼
Scope Association
      │
      ▼
ScopeResolver
      │
      ▼
Parent Scope

Once this mechanism is established, we can implement:

scopeExtension((scope) => {
  // Provider / owner
});

and:

scopeExtension((parent) => {
  // Consumer
});

without introducing React Context, prop drilling, global mutable scope state, or React Fiber internals.

📄 Project Philosophy

The project follows a simple principle:

Keep scope ownership local to component instances while making scope consumption transparent to descendants.

The implementation should prioritize:

Correctness
React compatibility
Instance isolation
Type safety
Small runtime footprint
Clear architecture
Minimal dependencies
Maintainability
⚠️ Development Status

This project is currently an experimental / early-stage library.

The core runtime is being developed first.

The public React API is defined, but the underlying React scope-resolution mechanism is still being researched and implemented.

Do not use the package in production yet.