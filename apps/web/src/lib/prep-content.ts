import type { StudyCard } from "@/types/prep";

export const prepCards: StudyCard[] = [
  {
    "id": "closures-and-lexical-scope",
    "mode": "Concept",
    "title": "Closures and lexical scope",
    "category": "JavaScript Core",
    "difficulty": "Core",
    "summary": "Understand how functions retain access to outer variables and why this powers encapsulation, callbacks, and bugs.",
    "whyItMatters": "Interviewers use closures to test whether you truly understand function execution, variable lifetime, and state isolation.",
    "fundamentals": [
      "A closure is created when a function remembers variables from its lexical scope after the outer function returns.",
      "Closures hold references to variables, not frozen snapshots of values.",
      "Common uses include data privacy, memoization, currying, event handlers, and factory functions.",
      "Common mistakes include stale loop variables, accidental memory retention, and confusing closure state with copied state."
    ],
    "interviewQuestion": "Implement a counter factory with increment, decrement, and reset methods. Explain why each returned method can still access the private count.",
    "solution": [
      "Store `count` in the outer function scope and return methods that close over it.",
      "Each method reads or mutates the same enclosed variable, so state remains private but shared within the returned object.",
      "A strong answer also mentions how `let` fixes classic loop closure bugs compared with `var`."
    ],
    "prompts": [
      "How would you prevent external code from mutating the private state directly?",
      "What changes if the counter methods are recreated on every call versus shared through a prototype?",
      "Can a closure cause memory issues in long-lived UI code?"
    ]
  },
  {
    "id": "event-loop-microtasks-and-macrotasks",
    "mode": "Concept",
    "title": "Event loop, microtasks, and macrotasks",
    "category": "Async JavaScript",
    "difficulty": "Advanced",
    "summary": "Build the exact mental model for execution order across synchronous code, promises, timers, and rendering.",
    "whyItMatters": "This is one of the highest-signal JS fundamentals topics because it exposes whether your async reasoning is precise or hand-wavy.",
    "fundamentals": [
      "The call stack executes synchronous code first.",
      "Promise callbacks are queued in the microtask queue and run before the next macrotask.",
      "Callbacks from `setTimeout`, I/O, and UI events are macrotasks.",
      "A candidate should be able to predict log order confidently and explain why."
    ],
    "interviewQuestion": "Predict the output order for a snippet mixing `console.log`, `Promise.resolve().then`, and `setTimeout`, then explain the runtime sequence.",
    "solution": [
      "Synchronous logs run immediately.",
      "Resolved promise callbacks run after the current stack is empty but before timers.",
      "Timer callbacks run in a later macrotask after microtasks are drained.",
      "Strong explanations separate stack, microtask queue, and macrotask queue instead of saying 'promises are faster'."
    ],
    "prompts": [
      "How would `await` change the scheduling model conceptually?",
      "Why can long microtask chains starve rendering?",
      "How do browser and Node event loops differ at a high level?"
    ]
  },
  {
    "id": "this-call-site-rules-and-binding",
    "mode": "Concept",
    "title": "`this`, call-site rules, and binding",
    "category": "JavaScript Core",
    "difficulty": "Core",
    "summary": "Reason about `this` based on how a function is called, not where it is defined.",
    "whyItMatters": "Pair-programming interviews often surface `this` bugs when candidates extract methods, pass callbacks, or mix arrow functions with object methods.",
    "fundamentals": [
      "`this` is determined by the call-site for regular functions.",
      "Arrow functions capture `this` lexically from the surrounding scope.",
      "`bind` creates a new function with fixed `this` and optional preset arguments.",
      "Constructor calls with `new` create a new object and bind `this` to it."
    ],
    "interviewQuestion": "Why does a method lose its `this` when passed as a callback, and what are the cleanest ways to fix it?",
    "solution": [
      "The call-site changes, so the original object is no longer the receiver.",
      "Fixes include wrapping with an arrow function, using `bind`, or redesigning to avoid context-heavy APIs.",
      "A strong answer points out that arrow functions should not replace methods when dynamic `this` is required."
    ],
    "prompts": [
      "When would you prefer a closure over `bind`?",
      "Why should class field arrow methods be used deliberately rather than everywhere?",
      "How would you explain `this` to someone who keeps thinking it is lexical?"
    ]
  },
  {
    "id": "prototypes-and-inheritance",
    "mode": "Concept",
    "title": "Prototypes and inheritance",
    "category": "JavaScript Core",
    "difficulty": "Advanced",
    "summary": "Understand how property lookup works and how objects share behavior without class-based copying.",
    "whyItMatters": "Senior-level interviewers often expect you to move beyond syntax and explain the object model under classes.",
    "fundamentals": [
      "Objects delegate property lookup through their prototype chain.",
      "Functions used as constructors have a `prototype` object shared by instances.",
      "ES6 classes are syntax over prototype-based inheritance.",
      "Instance properties live on each object, while prototype methods are shared."
    ],
    "interviewQuestion": "Explain the difference between instance methods and prototype methods, and why a reviewer might ask you to move methods to the prototype.",
    "solution": [
      "Instance methods are recreated per object and cost more memory.",
      "Prototype methods are shared and are the usual choice for behavior that does not need per-instance closure state.",
      "The best answer balances memory, clarity, and ergonomics instead of treating one style as always correct."
    ],
    "prompts": [
      "What happens when both the instance and prototype define the same property?",
      "How would you inspect the prototype chain at runtime?",
      "When is a factory plus closure a better choice than a prototype?"
    ]
  },
  {
    "id": "promises-async-await-and-error-propagation",
    "mode": "Concept",
    "title": "Promises, async/await, and error propagation",
    "category": "Async JavaScript",
    "difficulty": "Core",
    "summary": "Model async control flow cleanly and know how values and failures move through chains.",
    "whyItMatters": "Many pair-programming tasks involve API calls, retries, batching, or UI states where async mistakes create broken flows.",
    "fundamentals": [
      "Promises represent pending, fulfilled, or rejected async work.",
      "`await` pauses within an async function and unwraps fulfilled values or throws rejected ones.",
      "Returning a promise from `then` flattens into the chain.",
      "Errors can be handled with `.catch` or `try/catch`, but swallowed failures are a common bug."
    ],
    "interviewQuestion": "Implement a function that fetches data, retries once on failure, and surfaces a meaningful error if both attempts fail.",
    "solution": [
      "Keep the retry logic explicit so behavior is obvious in the interview.",
      "Wrap `await` calls in `try/catch` and preserve the original cause when rethrowing a custom error.",
      "Mention cancellation, timeout, or exponential backoff as worthwhile follow-ups depending on time."
    ],
    "prompts": [
      "Where should retries live: helper layer or calling site?",
      "What bugs happen if you forget to return inside a `then` callback?",
      "How would you run multiple independent requests concurrently?"
    ]
  },
  {
    "id": "debounce-throttle-and-rate-control",
    "mode": "Concept",
    "title": "Debounce, throttle, and rate control",
    "category": "Browser Patterns",
    "difficulty": "Advanced",
    "summary": "Control bursty event streams without breaking UX or correctness.",
    "whyItMatters": "This is a very common coding round topic because it checks timers, closures, edge cases, and practical frontend sense at once.",
    "fundamentals": [
      "Debounce delays execution until events stop for a given wait window.",
      "Throttle ensures execution happens at most once per interval.",
      "Leading and trailing behavior changes user experience and interview expectations.",
      "Implementation quality depends on preserving arguments, context, cancellation, and predictable timing."
    ],
    "interviewQuestion": "Implement `debounce(fn, wait)` and discuss how you would support immediate invocation and cancellation.",
    "solution": [
      "Store the timer id in a closure and reset it on each call.",
      "Use `apply` to preserve `this` and forward arguments.",
      "For cancellation, clear the timer and reset internal state.",
      "A stronger solution explains how trailing versus leading execution changes the API contract."
    ],
    "prompts": [
      "When would debounce be a bad choice for scroll tracking?",
      "How would you unit test timing-sensitive behavior?",
      "How can throttle still drop useful final updates?"
    ]
  },
  {
    "id": "typescript-type-system-fundamentals",
    "mode": "Concept",
    "title": "TypeScript type system fundamentals",
    "category": "TypeScript",
    "difficulty": "Core",
    "summary": "Use TypeScript to model intent, prevent invalid states, and improve maintainability without fighting inference.",
    "whyItMatters": "At 5 YOE, interviewers expect practical TS judgment, not just syntax recall.",
    "fundamentals": [
      "Prefer inference when the compiler already knows enough.",
      "Use interfaces or type aliases to express domain shapes and contracts clearly.",
      "Union types and narrowing help model valid states explicitly.",
      "Avoid `any`; prefer `unknown` when data must be validated before use."
    ],
    "interviewQuestion": "Design types for an API request state with `idle`, `loading`, `success`, and `error` so invalid combinations are impossible.",
    "solution": [
      "Use a discriminated union keyed by a shared literal field like `status`.",
      "Associate data only with the success state and error only with the error state.",
      "This lets TypeScript narrow safely in conditionals and prevents invalid mixed-state objects."
    ],
    "prompts": [
      "Why is `unknown` safer than `any`?",
      "When would you choose a union over optional fields?",
      "How do you keep runtime validation aligned with static types?"
    ]
  },
  {
    "id": "generics-constraints-and-reusable-apis",
    "mode": "Concept",
    "title": "Generics, constraints, and reusable APIs",
    "category": "TypeScript",
    "difficulty": "Advanced",
    "summary": "Write reusable utilities that keep type information instead of erasing it.",
    "whyItMatters": "Strong TypeScript interviews often move from basic annotations to API design with generics.",
    "fundamentals": [
      "Generics allow code to work across types while preserving relationships.",
      "Constraints like `<T extends { id: string }>` describe the minimum shape required.",
      "Good generic APIs model input-output relationships, not vague flexibility.",
      "Over-generalization makes APIs harder to read and infer."
    ],
    "interviewQuestion": "Implement a typed `groupBy` utility and explain how you would constrain the key selector.",
    "solution": [
      "Use generics for the item type and return a record keyed by the selector result.",
      "Constrain the selector return type to `string | number | symbol` if you want direct object keys.",
      "Mention `Map` as an alternative when keys are richer or insertion order matters."
    ],
    "prompts": [
      "How would you preserve literal types instead of widening them?",
      "What makes a generic too abstract for production code?",
      "How would you expose good autocomplete for a helper like this?"
    ]
  },
  {
    "id": "immutability-and-structural-sharing",
    "mode": "Concept",
    "title": "Immutability and structural sharing",
    "category": "Data Handling",
    "difficulty": "Core",
    "summary": "Update nested state safely without unintended mutation and know the tradeoffs involved.",
    "whyItMatters": "Many bugs in pair-programming rounds come from mutating inputs or leaking shared state.",
    "fundamentals": [
      "Primitive values are immutable; objects and arrays are mutable by default.",
      "Immutable updates create new containers for changed paths while reusing unchanged branches.",
      "Mutation can be fine in controlled internals, but public contracts should be explicit.",
      "Shallow copying is not the same as deep copying."
    ],
    "interviewQuestion": "Update a nested cart state when quantity changes, without mutating the original object.",
    "solution": [
      "Copy only the objects and arrays on the changed path.",
      "Keep the function pure so tests are straightforward.",
      "A strong explanation mentions why deep cloning everything is usually wasteful."
    ],
    "prompts": [
      "How would you verify no mutation occurred?",
      "What bugs show up when copying only the top-level object?",
      "When is in-place mutation acceptable in a performance-sensitive utility?"
    ]
  },
  {
    "id": "testing-mindset-in-pair-programming",
    "mode": "Concept",
    "title": "Testing mindset in pair programming",
    "category": "Engineering Quality",
    "difficulty": "Core",
    "summary": "Demonstrate how you de-risk code by naming cases before implementation.",
    "whyItMatters": "Interviewers often reward candidates who think like maintainers, not just coders.",
    "fundamentals": [
      "List happy path, edge cases, invalid inputs, and performance-sensitive cases up front.",
      "Break problems into pure functions where tests become obvious.",
      "Narrating tests during the interview builds trust even if you are not writing a full test suite.",
      "Regression thinking is a senior signal."
    ],
    "interviewQuestion": "You are asked to implement a function to merge overlapping intervals. What tests would you name before coding?",
    "solution": [
      "Mention empty input, one interval, already merged input, touching intervals, fully overlapping intervals, and unsorted input.",
      "Clarify whether `[1, 2]` and `[2, 3]` should merge.",
      "This shows problem framing skill before algorithm work begins."
    ],
    "prompts": [
      "How do you avoid over-testing trivial branches during an interview?",
      "What makes a test valuable versus redundant?",
      "How can named tests guide implementation structure?"
    ]
  },
  {
    "id": "polyfill-array-prototype-map",
    "mode": "Question",
    "title": "Polyfill `Array.prototype.map`",
    "category": "JavaScript Core",
    "difficulty": "Core",
    "summary": "A classic implementation prompt that tests iteration, array shape handling, and API contracts.",
    "whyItMatters": "It looks simple, but interviewers use it to see whether you ask about sparse arrays, callback signatures, and immutability.",
    "fundamentals": [
      "Clarify whether to mimic native sparse array behavior or implement a simplified version.",
      "Understand callback parameters: current value, index, and original array.",
      "The original array must not be mutated.",
      "Result length typically matches the input length."
    ],
    "interviewQuestion": "Implement a simplified `map` polyfill.",
    "solution": [
      "Loop over the array, invoke the callback for each present item, and place transformed values in a new array.",
      "If matching native behavior, skip missing indices rather than converting them to explicit `undefined` values.",
      "Explain time complexity as O(n) and space complexity as O(n)."
    ],
    "prompts": [
      "What would change for `filter` and `reduce`?",
      "How would you handle `thisArg` support?",
      "Why do sparse arrays matter?"
    ]
  },
  {
    "id": "build-a-promise-pool-with-concurrency-limit",
    "mode": "Question",
    "title": "Build a promise pool with concurrency limit",
    "category": "Async JavaScript",
    "difficulty": "Advanced",
    "summary": "Coordinate multiple async tasks while capping parallel work.",
    "whyItMatters": "This problem is common in product companies because it reflects real backend and frontend coordination challenges.",
    "fundamentals": [
      "Separate task creation from task execution.",
      "Track active tasks and schedule the next task when one settles.",
      "Preserve output ordering if required by the API contract.",
      "Clarify failure behavior early: fail-fast or collect partial results."
    ],
    "interviewQuestion": "Given an array of async functions and a concurrency limit, run them with at most `limit` active at a time.",
    "solution": [
      "Use an index pointer plus a shared results array.",
      "Start up to `limit` workers that repeatedly pull the next task until no tasks remain.",
      "Store each resolved value by original index so result order stays deterministic.",
      "Discuss how you would handle rejection: short-circuit, retry, or return settled states."
    ],
    "prompts": [
      "How would you cancel remaining work on first failure?",
      "What if tasks are promises instead of functions?",
      "How do you prevent race conditions on the shared index?"
    ]
  },
  {
    "id": "flatten-nested-objects-for-analytics-payloads",
    "mode": "Question",
    "title": "Flatten nested objects for analytics payloads",
    "category": "Data Handling",
    "difficulty": "Core",
    "summary": "Transform recursive data into a stable serializable shape.",
    "whyItMatters": "This kind of practical transformation task appears frequently in pair-programming rounds.",
    "fundamentals": [
      "Decide how keys should be joined, for example `user.address.city`.",
      "Clarify how to handle arrays, null, dates, and circular references.",
      "Recursion is natural, but iterative approaches can avoid stack depth issues.",
      "Stable, predictable output matters more than cleverness."
    ],
    "interviewQuestion": "Flatten a nested object into dot-separated keys.",
    "solution": [
      "Walk each key recursively and accumulate the parent path.",
      "Treat non-object terminal values as leaves to emit.",
      "Explicitly define how arrays are serialized before coding to avoid ambiguity."
    ],
    "prompts": [
      "Should arrays become `items.0.name` or remain intact?",
      "How would you avoid mutating the accumulator unexpectedly?",
      "What would break if the input contains cycles?"
    ]
  },
  {
    "id": "implement-deep-equality",
    "mode": "Question",
    "title": "Implement deep equality",
    "category": "JavaScript Core",
    "difficulty": "Advanced",
    "summary": "Compare nested values carefully while respecting type differences and recursion.",
    "whyItMatters": "Interviewers like this because it surfaces edge-case discipline and API clarity.",
    "fundamentals": [
      "Start by separating primitive comparison from object comparison.",
      "Arrays, plain objects, dates, maps, sets, and functions all need policy decisions.",
      "Cycle detection is required for a production-safe deep compare.",
      "Reference equality can short-circuit identical objects."
    ],
    "interviewQuestion": "Write a deep equality function for common JS values and explain what cases you are intentionally not supporting.",
    "solution": [
      "Handle strict equality first, then compare types, nulls, arrays, and plain objects recursively.",
      "Check key counts and compare corresponding values.",
      "State the boundaries clearly instead of pretending to support every JS value perfectly in interview time."
    ],
    "prompts": [
      "Would `NaN` equal `NaN` in your implementation?",
      "How would you support cyclic objects?",
      "Why is scoping the problem explicitly a senior move here?"
    ]
  },
  {
    "id": "type-safe-event-emitter",
    "mode": "Question",
    "title": "Type-safe event emitter",
    "category": "TypeScript",
    "difficulty": "Advanced",
    "summary": "Design a small API that preserves event names and payload types.",
    "whyItMatters": "This tests TypeScript fluency, API design, and maintainability together.",
    "fundamentals": [
      "Model events as a map from event names to payload shapes.",
      "Use generics so `emit` and `on` stay aligned.",
      "Prefer ergonomic APIs that are easy to consume correctly.",
      "Consider unsubscribe support and handler cleanup."
    ],
    "interviewQuestion": "Implement a TypeScript event emitter where `emit('user:created', payload)` is type-checked against the registered event map.",
    "solution": [
      "Define `EventMap` as a generic record type.",
      "Type `on` and `emit` using `K extends keyof EventMap` so payloads narrow correctly per event.",
      "Store handlers in a dictionary keyed by event name and return an unsubscribe function from `on`."
    ],
    "prompts": [
      "How would you support events with no payload?",
      "Would you choose arrays or sets for listener storage?",
      "How would you avoid memory leaks in a long-lived service?"
    ]
  },
  {
    "id": "merge-intervals",
    "mode": "Question",
    "title": "Merge intervals",
    "category": "Algorithms for Product Rounds",
    "difficulty": "Core",
    "summary": "A common structured problem where clear assumptions and neat iteration matter more than fancy code.",
    "whyItMatters": "This is often used to observe how you communicate sorting, edge cases, and state updates during implementation.",
    "fundamentals": [
      "Sort intervals by start time before merging.",
      "Keep a result list and compare with the last merged interval.",
      "Clarify whether touching intervals count as overlapping.",
      "Edge cases include empty input and unsorted intervals."
    ],
    "interviewQuestion": "Merge overlapping intervals efficiently.",
    "solution": [
      "Sort by start, seed the result with the first interval, and expand or append as you iterate.",
      "Time complexity is O(n log n) due to sorting; the merge pass is O(n).",
      "Explain why sorting is what makes the single-pass merge possible."
    ],
    "prompts": [
      "How would you return the original indices of merged groups?",
      "What if intervals stream in over time?",
      "How would you test touching endpoints?"
    ]
  },
  {
    "id": "implement-memoize-with-resolver-support",
    "mode": "Practice",
    "title": "Implement `memoize` with resolver support",
    "category": "JavaScript Core",
    "difficulty": "Advanced",
    "summary": "Design a utility that caches function results while keeping API decisions explicit.",
    "whyItMatters": "This exercise blends closures, maps, hashing strategy, and tradeoff discussion.",
    "fundamentals": [
      "A cache key strategy must be defined: first argument, serialized arguments, or custom resolver.",
      "`Map` is often a better cache than a plain object for arbitrary keys.",
      "Memoization is only correct for pure functions with stable inputs.",
      "Cache invalidation and memory growth deserve mention at senior levels."
    ],
    "interviewQuestion": "Build a `memoize` helper that optionally accepts a resolver for generating cache keys.",
    "solution": [
      "Return a wrapper that checks a `Map` for the computed key before calling the original function.",
      "If no resolver is provided, define a simple default and acknowledge its limits.",
      "A strong candidate discusses cache eviction and object-key identity tradeoffs."
    ],
    "prompts": [
      "What happens if the function depends on external mutable state?",
      "Would JSON stringification be a safe default key strategy?",
      "How would you expose cache clearing?"
    ]
  },
  {
    "id": "build-promise-allsettled-from-scratch",
    "mode": "Practice",
    "title": "Build `Promise.allSettled` from scratch",
    "category": "Async JavaScript",
    "difficulty": "Core",
    "summary": "Coordinate multiple async results without failing fast.",
    "whyItMatters": "This is an interview-friendly way to probe promise handling, ordering, and result normalization.",
    "fundamentals": [
      "Every input must produce a result record, whether fulfilled or rejected.",
      "Output order should match input order, not completion order.",
      "The wrapper promise resolves only when all inputs settle.",
      "Non-promise values should be wrapped with `Promise.resolve`."
    ],
    "interviewQuestion": "Implement a simplified `Promise.allSettled`.",
    "solution": [
      "Iterate through inputs, normalize each with `Promise.resolve`, and write settlement objects into a results array by index.",
      "Track how many items have settled and resolve when that count reaches the input length.",
      "Remember to handle the empty-input case immediately."
    ],
    "prompts": [
      "How does this differ from `Promise.all` semantically?",
      "How would you explain the empty array edge case?",
      "What would break if you pushed results in completion order?"
    ]
  },
  {
    "id": "design-a-typed-cache-with-ttl",
    "mode": "Practice",
    "title": "Design a typed cache with TTL",
    "category": "TypeScript",
    "difficulty": "Advanced",
    "summary": "Build a reusable cache abstraction with expiry semantics and strong types.",
    "whyItMatters": "Product-company interviews increasingly include design-flavored coding tasks like this.",
    "fundamentals": [
      "Separate public API from internal storage details.",
      "Keys, values, and expiry metadata should be modeled clearly.",
      "Clarify whether expiry is lazy, eager, or both.",
      "Time handling is simple in interviews but easy to get subtly wrong."
    ],
    "interviewQuestion": "Implement a generic in-memory cache with `get`, `set`, `has`, and TTL expiration.",
    "solution": [
      "Store value plus expiry timestamp in a `Map`.",
      "On reads, evict expired entries lazily before returning.",
      "Keep the API generic with `Cache<K, V>` style types and explain where background cleanup could fit later."
    ],
    "prompts": [
      "Would you allow per-entry TTL overrides?",
      "How would you test time-dependent behavior?",
      "What changes if this cache is shared across async requests?"
    ]
  },
  {
    "id": "refactor-a-callback-heavy-flow-to-async-await",
    "mode": "Practice",
    "title": "Refactor a callback-heavy flow to async/await",
    "category": "Async JavaScript",
    "difficulty": "Core",
    "summary": "Practice cleaning up nested control flow while preserving sequencing and error handling.",
    "whyItMatters": "Interviewers often care as much about readability and maintainability as raw implementation speed.",
    "fundamentals": [
      "Flattening code is only good if error behavior stays explicit.",
      "Concurrent steps should remain concurrent; do not serialize everything accidentally.",
      "Small helper functions can make async flows easier to reason about.",
      "Narrating control flow changes is a strong pairing signal."
    ],
    "interviewQuestion": "You are given nested callbacks for fetching user data, permissions, and recommendations. Refactor it to readable async/await code.",
    "solution": [
      "Promisify the callback APIs or wrap them in promises first.",
      "Use `await` for dependent steps and `Promise.all` for independent ones.",
      "Centralize error handling so the flow is easier to maintain."
    ],
    "prompts": [
      "How would you preserve partial results if one independent call fails?",
      "Where would you add logging without cluttering the flow?",
      "How do you decide whether helper extraction improves or hurts readability?"
    ]
  },
  {
    "id": "implement-groupby-and-discuss-api-design",
    "mode": "Practice",
    "title": "Implement `groupBy` and discuss API design",
    "category": "Data Handling",
    "difficulty": "Core",
    "summary": "Solve the coding problem, then explain how you would shape the utility for production use.",
    "whyItMatters": "This is great pair-programming practice because follow-up discussion matters as much as the first pass.",
    "fundamentals": [
      "The grouping criterion can be a property name or a callback.",
      "Object output is simple, while `Map` is more flexible.",
      "Naming, key collisions, and type inference are part of the design conversation.",
      "Keep the first version small and correct before generalizing."
    ],
    "interviewQuestion": "Implement `groupBy` for an array of objects and then discuss how you would make it reusable.",
    "solution": [
      "Build the baseline with a loop or reduce and append items to buckets keyed by the selector result.",
      "Then discuss a generic callback-based API and whether `Map` improves correctness for non-string keys.",
      "This is a nice place to show iterative improvement instead of over-engineering from the start."
    ],
    "prompts": [
      "How would you make the TypeScript types helpful but not noisy?",
      "What if the selector returns `undefined`?",
      "How would you support stable ordering guarantees?"
    ]
  },
  {
    "id": "hoisting-tdz-and-execution-context-creation",
    "mode": "Concept",
    "title": "Hoisting, TDZ, and execution context creation",
    "category": "JavaScript Core",
    "difficulty": "Core",
    "summary": "Understand what JavaScript allocates before execution begins and why `var`, `let`, `const`, and functions behave differently.",
    "whyItMatters": "This is one of the most common interview filters because shallow answers sound confident but break down immediately under small code puzzles.",
    "fundamentals": [
      "Execution context creation happens before line-by-line execution, so declarations are processed ahead of runtime statements.",
      "`var` is hoisted and initialized to `undefined`, while `let` and `const` are hoisted but remain uninitialized inside the temporal dead zone.",
      "Function declarations are fully hoisted, but function expressions only hoist the variable binding, not the assigned function value.",
      "A good answer focuses on environment creation and initialization timing, not the misleading shortcut that JavaScript 'moves code to the top'."
    ],
    "interviewQuestion": "Explain why accessing a `var` before assignment gives `undefined` while accessing a `let` before declaration throws a ReferenceError.",
    "solution": [
      "During creation, `var` gets storage plus `undefined` initialization, so reads succeed but return `undefined` until assignment happens.",
      "`let` and `const` bindings exist during creation too, but they are not initialized until the declaration executes, which creates the TDZ behavior.",
      "Strong candidates also mention that `const` differs from `let` after initialization because reassignment is blocked, not because of a different hoisting model."
    ],
    "prompts": [
      "Why does `typeof` usually feel safe, and what changes for identifiers in the TDZ?",
      "How would you explain hoisting without teaching a wrong mental model?",
      "What output would you expect from a function declaration versus a function expression called before assignment?"
    ]
  },
  {
    "id": "lexical-scope-block-scope-and-scope-chain",
    "mode": "Concept",
    "title": "Lexical scope, block scope, and scope chain",
    "category": "JavaScript Core",
    "difficulty": "Core",
    "summary": "Build the exact lookup rules for variables and separate lexical scope from call-site behavior.",
    "whyItMatters": "This powers closures, `this` explanations, module design, and many of the subtle bugs interviewers expect 5 YOE candidates to untangle cleanly.",
    "fundamentals": [
      "Lexical scope is determined by where code is written, not where a function is invoked.",
      "Variable lookup climbs from local scope to parent scope to global scope until a binding is found or a ReferenceError occurs.",
      "`let` and `const` are block-scoped, while `var` is function-scoped and leaks through plain blocks.",
      "A function can see outer scopes, but outer scopes cannot look inward into child scopes."
    ],
    "interviewQuestion": "Why does a function defined in one scope keep reading variables from that scope even when called from another function with variables of the same name?",
    "solution": [
      "The function closes over the lexical environment where it was created, so resolution follows that static scope chain.",
      "Calling the function from somewhere else does not rewrite its surrounding scope, which is why JavaScript has lexical rather than dynamic scoping.",
      "A strong answer contrasts scope lookup with `this`, which is resolved differently."
    ],
    "prompts": [
      "How would you prove lexical scope using a small nested function example?",
      "Why is block scope one of the reasons `let` usually beats `var` in modern code?",
      "What kinds of refactors accidentally change scope behavior?"
    ]
  },
  {
    "id": "constructor-functions-new-and-class-mental-models",
    "mode": "Concept",
    "title": "Constructor functions, `new`, and class mental models",
    "category": "JavaScript Core",
    "difficulty": "Advanced",
    "summary": "Understand what `new` actually does under the hood and how that relates to prototypes and ES classes.",
    "whyItMatters": "Senior interviews often expect you to go beyond syntax and explain instance creation mechanics clearly.",
    "fundamentals": [
      "Calling a function with `new` creates a fresh object, links it to the constructor's prototype, binds `this`, and returns the new object unless another object is returned explicitly.",
      "Constructor functions and ES classes both rely on prototype delegation under the hood.",
      "Instance fields are copied onto each object, while shared behavior should usually live on the prototype.",
      "Forgetting `new` can break expectations because `this` binding changes entirely."
    ],
    "interviewQuestion": "Walk through what happens step by step when JavaScript evaluates `const user = new User('Asha')`.",
    "solution": [
      "Create a new empty object, connect its internal prototype to `User.prototype`, and bind `this` inside `User` to that object.",
      "Execute the constructor body, attaching instance data during that call.",
      "Return the created object automatically unless the constructor explicitly returns another object."
    ],
    "prompts": [
      "When is a factory function better than a constructor or class?",
      "Why are prototype methods more memory-efficient than methods created in the constructor?",
      "How would you explain `instanceof` in terms of prototype linkage?"
    ]
  },
  {
    "id": "destructuring-rest-and-spread",
    "mode": "Concept",
    "title": "Destructuring, rest, and spread",
    "category": "ES6+ Patterns",
    "difficulty": "Core",
    "summary": "Use modern syntax intentionally without hiding data-shape assumptions or performance costs.",
    "whyItMatters": "Interviewers expect fluency here, but strong candidates also know where these operators are expressive versus risky.",
    "fundamentals": [
      "Destructuring extracts values from arrays or objects using matching structure and optional defaults.",
      "Rest gathers remaining values into a new array or object, while spread expands iterables or object properties outward.",
      "Spread performs shallow copying, not deep cloning.",
      "Clear destructuring can improve readability, but overdoing it can obscure nullability and shape expectations."
    ],
    "interviewQuestion": "How would you safely extract nested data from an API response while handling missing fields and preserving immutability in updates?",
    "solution": [
      "Use destructuring with defaults where the contract is reasonably stable, or guard with optional chaining when fields may be missing.",
      "Use object and array spread for shallow immutable updates along only the paths that change.",
      "Call out explicitly that nested objects remain shared unless those deeper levels are copied too."
    ],
    "prompts": [
      "Why is spread not a deep clone?",
      "When does destructuring make code harder to debug?",
      "How would you update one element in an array of objects immutably?"
    ]
  },
  {
    "id": "array-methods-as-interview-building-blocks",
    "mode": "Concept",
    "title": "Array methods as interview building blocks",
    "category": "Data Handling",
    "difficulty": "Core",
    "summary": "Master the behavior and tradeoffs of `map`, `filter`, `reduce`, `find`, `some`, and `every` so you can choose intentionally under pressure.",
    "whyItMatters": "Product-company pair-programming rounds often use simple transformations to evaluate clarity, complexity awareness, and API fluency.",
    "fundamentals": [
      "`map` transforms while preserving length, `filter` keeps matching items, and `reduce` folds a collection into a single result.",
      "`find` returns the first matching item, while `some` and `every` short-circuit to boolean answers.",
      "Choosing the right method communicates your intent better than forcing everything through `reduce`.",
      "A strong answer mentions immutability, callback shape, and time complexity without overexplaining."
    ],
    "interviewQuestion": "Given a list of orders, compute total revenue by status and identify whether any order violates a validation rule.",
    "solution": [
      "Use `filter` or direct conditional logic to focus the relevant subset, then `reduce` for aggregation.",
      "Use `some` for rule violations because it short-circuits once a failing case is found.",
      "Explain why this is clearer than a single giant `reduce` that tries to do everything."
    ],
    "prompts": [
      "When is `reduce` elegant, and when is it a readability trap?",
      "How do sparse arrays affect iteration semantics for some array methods?",
      "Would you ever switch from chained methods to a plain loop in interview code?"
    ]
  },
  {
    "id": "type-checking-typeof-instanceof-and-better-guards",
    "mode": "Concept",
    "title": "Type checking: `typeof`, `instanceof`, and better guards",
    "category": "JavaScript Core",
    "difficulty": "Advanced",
    "summary": "Know what the standard type operators do well, where they lie, and how to write safer runtime checks.",
    "whyItMatters": "This comes up in deep-equality, validation, polyfills, and any production-flavored utility interview problem.",
    "fundamentals": [
      "`typeof` is reliable for primitives like `string`, `number`, `boolean`, `undefined`, `symbol`, and `bigint`, but returns `object` for arrays and even `null`.",
      "`instanceof` checks prototype-chain relationships and is useful for constructor-based types, but it depends on realm and prototype identity.",
      "`Array.isArray` and `Object.prototype.toString.call(value)` are often safer for specific runtime checks.",
      "A senior answer scopes the desired guarantee instead of claiming one operator solves all type detection."
    ],
    "interviewQuestion": "How would you distinguish between `null`, arrays, plain objects, dates, and functions in a utility that validates user input?",
    "solution": [
      "Handle `null` explicitly first because it is the classic `typeof` edge case.",
      "Use `Array.isArray` for arrays, `typeof value === 'function'` for functions, and a more precise tag or constructor check for dates and other built-ins.",
      "If plain objects specifically matter, define what 'plain' means and test for that instead of treating every object alike."
    ],
    "prompts": [
      "Why can `instanceof Array` fail across iframes or other realms?",
      "What is the interview-safe way to explain `typeof null === 'object'`?",
      "How would you design a reusable `getType` helper without overselling it?"
    ]
  },
  {
    "id": "promise-combinators-and-concurrency-semantics",
    "mode": "Concept",
    "title": "Promise combinators and concurrency semantics",
    "category": "Async JavaScript",
    "difficulty": "Advanced",
    "summary": "Go beyond basic promises and understand how `all`, `allSettled`, `race`, and `any` express different failure and success contracts.",
    "whyItMatters": "This is a strong differentiator in pair-programming rounds because it shows you understand API design, not just syntax.",
    "fundamentals": [
      "`Promise.all` resolves when all inputs fulfill and rejects fast on the first rejection.",
      "`Promise.allSettled` waits for every input and returns normalized outcome records.",
      "`Promise.race` settles with the first settled promise, while `Promise.any` fulfills with the first fulfillment and rejects only if all reject.",
      "Choosing the combinator should be driven by business semantics, not habit."
    ],
    "interviewQuestion": "You need to load user profile, feature flags, and recommendation data. Which promise combinator would you use if some failures are tolerable but profile failure is not?",
    "solution": [
      "Treat required and optional work differently instead of forcing one combinator across everything.",
      "Use `Promise.all` for must-have dependencies when failure should block the flow, and use `allSettled` or explicit per-call handling for optional data.",
      "A strong answer recognizes that combining async results is really an API contract question."
    ],
    "prompts": [
      "When is `Promise.race` useful beyond toy timeout examples?",
      "Why can `Promise.all` hide partial-success opportunities if used carelessly?",
      "How would you preserve typed result handling in TypeScript?"
    ]
  },
  {
    "id": "modules-strict-mode-and-runtime-boundaries",
    "mode": "Concept",
    "title": "Modules, strict mode, and runtime boundaries",
    "category": "Runtime & Tooling",
    "difficulty": "Advanced",
    "summary": "Understand the practical differences between ES modules and CommonJS and why module code changes execution rules.",
    "whyItMatters": "At 5 YOE, candidates are expected to understand the environment their code runs in, not just write snippets in isolation.",
    "fundamentals": [
      "ES modules use static `import` and `export`, which enables better tooling, tree-shaking, and earlier analysis.",
      "CommonJS uses dynamic `require` and `module.exports`, historically common in Node ecosystems.",
      "Modules create their own scope and help avoid accidental globals.",
      "Strict mode changes behaviors like silent global creation and bare-function `this`, and ES modules are strict by default."
    ],
    "interviewQuestion": "What practical differences matter between ES modules and CommonJS when you debug imports, side effects, and runtime behavior?",
    "solution": [
      "ES modules are analyzed statically, so imports are known before execution and can support optimizations like tree-shaking.",
      "CommonJS is more dynamic and historically simpler in Node, but that flexibility can make static analysis and interop trickier.",
      "Strong answers also note that module systems affect load timing, default export interop, and strict-mode behavior."
    ],
    "prompts": [
      "Why are accidental globals less likely in module code?",
      "How would you explain strict mode to someone who only knows modern bundler setups?",
      "What import issues have you actually seen in mixed ESM and CommonJS codebases?"
    ]
  },
  {
    "id": "map-set-weakmap-and-the-right-collection-choice",
    "mode": "Question",
    "title": "Map, Set, WeakMap, and the right collection choice",
    "category": "Data Handling",
    "difficulty": "Advanced",
    "summary": "Choose the right storage primitive based on key shape, uniqueness, iteration needs, and garbage-collection behavior.",
    "whyItMatters": "Interviewers like this because it connects language knowledge to practical API design.",
    "fundamentals": [
      "`Map` supports keys of any type and preserves insertion order.",
      "`Set` stores unique values and is useful for membership tracking and deduplication.",
      "`WeakMap` only allows object keys and does not prevent those keys from being garbage-collected.",
      "Weak collections are intentionally non-iterable because liveness is not stable for enumeration."
    ],
    "interviewQuestion": "When would you choose `Map` over a plain object, and when would `WeakMap` be the better fit?",
    "solution": [
      "Choose `Map` when keys are not just strings or when ordered iteration and dedicated collection APIs improve clarity.",
      "Choose `WeakMap` for metadata tied to object lifetimes, such as associating private state with class instances.",
      "Mention that plain objects are still fine for simple JSON-like records with known string keys."
    ],
    "prompts": [
      "Why can `Object.create(null)` sometimes be better than a normal object?",
      "How would you implement deduplication with a `Set` while preserving order?",
      "What makes weak collections unsuitable for reporting or debugging views?"
    ]
  },
  {
    "id": "event-propagation-delegation-and-dom-interview-reasoning",
    "mode": "Question",
    "title": "Event propagation, delegation, and DOM interview reasoning",
    "category": "Browser Patterns",
    "difficulty": "Core",
    "summary": "Understand capturing, bubbling, default behavior, and why event delegation is often the cleaner design.",
    "whyItMatters": "This is common in frontend pair-programming rounds because it tests real browser understanding beyond React abstractions.",
    "fundamentals": [
      "Events can move through the capture phase, target phase, and bubble phase.",
      "`stopPropagation` stops further propagation, while `preventDefault` blocks the default browser action.",
      "Event delegation attaches a handler higher in the DOM and reacts based on `event.target` or a closer match.",
      "Delegation reduces listener count and handles dynamic children naturally."
    ],
    "interviewQuestion": "A list renders thousands of interactive rows. How would you handle clicks efficiently and what event APIs would you use?",
    "solution": [
      "Attach a single delegated listener to a stable parent instead of binding a separate listener to every row.",
      "Use event target matching to identify which child was interacted with.",
      "Call `preventDefault` or `stopPropagation` only when behavior really requires it, and explain why overusing them can create hard-to-debug behavior."
    ],
    "prompts": [
      "How would you debug whether a handler runs during capture or bubbling?",
      "When does delegation become awkward or unsafe?",
      "What is the difference between `stopPropagation` and `stopImmediatePropagation`?"
    ]
  },
  {
    "id": "implement-object-flattening-with-array-and-type-guards",
    "mode": "Practice",
    "title": "Implement object flattening with array and type guards",
    "category": "Data Handling",
    "difficulty": "Advanced",
    "summary": "Take the existing flattening exercise further by handling arrays, nulls, and plain-object checks explicitly.",
    "whyItMatters": "This raises the difficulty from a recursion drill to the kind of robust utility thinking strong interviewers want.",
    "fundamentals": [
      "You must decide whether arrays become indexed dotted paths, remain terminal values, or branch by configuration.",
      "Null should not be recursed into even though `typeof null` is `object`.",
      "The implementation becomes cleaner once you define a narrow `isPlainObject` helper.",
      "Problem scoping is part of the solution quality."
    ],
    "interviewQuestion": "Enhance a `flattenObject` helper so it handles arrays, skips null recursion, and stays explicit about unsupported inputs.",
    "solution": [
      "Write a small type guard first so the recursion knows exactly when to continue deeper.",
      "Preserve a consistent path-building strategy for arrays, such as `items.0.name`.",
      "State unsupported cases like cyclic references up front unless the interviewer asks you to handle them."
    ],
    "prompts": [
      "Would you return a plain object or `Map` here, and why?",
      "How would you test the null and array branches quickly?",
      "What is the cleanest place to put cycle detection if needed later?"
    ]
  },
  {
    "id": "build-a-proxy-backed-validated-object",
    "mode": "Practice",
    "title": "Build a Proxy-backed validated object",
    "category": "Runtime & Tooling",
    "difficulty": "Advanced",
    "summary": "Use `Proxy` and `Reflect` to intercept writes, enforce constraints, and discuss when metaprogramming helps versus harms.",
    "whyItMatters": "This is less common than closures or promises, but it is a great differentiator when an interviewer pushes into advanced JavaScript.",
    "fundamentals": [
      "A proxy can intercept `get`, `set`, `has`, deletion, and other object operations.",
      "`Reflect` provides the default behavior in a consistent function form and is often used inside proxy traps.",
      "Validation logic should stay predictable and focused rather than turning the proxy into a magical black box.",
      "Metaprogramming is powerful, but debuggability and developer surprise are real tradeoffs."
    ],
    "interviewQuestion": "Implement a proxy that validates a `user.age` write and logs property access without breaking normal object semantics.",
    "solution": [
      "Use a `set` trap to validate the property and delegate valid writes with `Reflect.set`.",
      "Use a `get` trap only for lightweight observation or computed behavior so reads stay unsurprising.",
      "A strong answer calls out that plain functions or schemas are often simpler unless interception is genuinely needed."
    ],
    "prompts": [
      "When would you avoid Proxy even if it looks elegant?",
      "Why is `Reflect.set` preferable to writing directly to the target in many traps?",
      "How would you make proxy-based validation testable?"
    ]
  },
  {
    "id": "serialize-and-restore-rich-data-safely",
    "mode": "Practice",
    "title": "Serialize and restore rich data safely",
    "category": "Runtime & Tooling",
    "difficulty": "Core",
    "summary": "Practice `JSON.stringify` and `JSON.parse` with replacers, revivers, and the limits of JSON-based cloning.",
    "whyItMatters": "This looks basic, but strong candidates know exactly what JSON preserves, what it destroys, and how to state those boundaries clearly.",
    "fundamentals": [
      "JSON supports a limited data model and drops functions, `undefined`, and many richer runtime types.",
      "A replacer can customize serialization, and a reviver can transform values during parsing.",
      "Dates become strings unless you explicitly restore them.",
      "JSON-based deep clone works only for a narrow subset of values and should be described that way."
    ],
    "interviewQuestion": "How would you serialize an object containing dates and then restore those dates on parse without pretending JSON can preserve every runtime type?",
    "solution": [
      "Serialize intentionally, then use a reviver or a post-parse normalization step to convert date strings back into `Date` objects.",
      "Make it explicit that functions, symbols, class instances, and cyclic objects require different handling.",
      "A good interview answer is less about clever code and more about accurately defining the boundary."
    ],
    "prompts": [
      "When would `structuredClone` be a better answer than JSON cloning?",
      "How would you detect or prevent cycles before stringifying?",
      "What data-loss bugs show up when people casually use JSON as a clone utility?"
    ]
  }
];
