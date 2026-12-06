"use client";

import { useMemo, useState } from "react";
import {
  browserRunnableTools,
  toolCatalog,
  toolGroups,
  usageExamples,
  type ToolEntry,
} from "@/lib/tools";
import { runBrowserUtility } from "@/lib/playground";

const browserSamples: Record<string, string> = {
  "b64-encode": "hello world",
  "b64-decode": "aGVsbG8gd29ybGQ=",
  "url-encode": "name=Asha & co",
  "url-decode": "name%3DAsha%20%26%20co",
  "hex-encode": "hello",
  "hex-decode": "68656c6c6f",
  "html-escape": '<p>Tom & "Jerry"</p>',
  "html-unescape": "&lt;p&gt;Hello &amp; welcome&lt;/p&gt;",
  "json-format": '{"name":"Asha","active":true}',
  "json-minify": '{ "name": "Asha", "active": true }',
  hash: "hello",
  "jwt-decode":
    "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjMiLCJleHAiOjE5OTk5OTk5OTl9.signature",
  "case-convert": "HTTPServerError",
  slugify: "Héllo, World! 2026",
  count: "one two three\nfour five",
};

function findTool(command: string) {
  return toolCatalog.find((tool) => tool.command === command) ?? toolCatalog[0];
}

export function Toolbox() {
  const [activeCommand, setActiveCommand] = useState("b64-encode");
  const [input, setInput] = useState(browserSamples["b64-encode"]);
  const [output, setOutput] = useState("");
  const [runError, setRunError] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [caseStyle, setCaseStyle] = useState<
    "snake" | "camel" | "pascal" | "kebab" | "constant" | "title" | "upper" | "lower"
  >("snake");
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState("All");
  const [copyMessage, setCopyMessage] = useState("");

  const activeTool = findTool(activeCommand);
  const runnableTools = toolCatalog.filter((tool) =>
    browserRunnableTools.has(tool.command),
  );
  const filteredTools = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return toolCatalog.filter((tool) => {
      const inGroup = activeGroup === "All" || tool.group === activeGroup;
      const matchesQuery =
        !normalizedQuery ||
        `${tool.command} ${tool.title} ${tool.group} ${tool.description}`
          .toLowerCase()
          .includes(normalizedQuery);
      return inGroup && matchesQuery;
    });
  }, [activeGroup, query]);

  function chooseTool(tool: ToolEntry) {
    setActiveCommand(tool.command);
    setInput(browserSamples[tool.command] ?? "");
    setOutput("");
    setRunError("");
    document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
  }

  async function runTool() {
    setIsRunning(true);
    setRunError("");
    setOutput("");
    try {
      const result = await runBrowserUtility(activeCommand, input, { caseStyle });
      setOutput(result);
    } catch (error) {
      setRunError(error instanceof Error ? error.message : "The example could not be run.");
    } finally {
      setIsRunning(false);
    }
  }

  async function copyText(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyMessage(`${label} copied`);
      window.setTimeout(() => setCopyMessage(""), 1800);
    } catch {
      setCopyMessage("Clipboard access is unavailable in this browser");
      window.setTimeout(() => setCopyMessage(""), 2600);
    }
  }

  function selectPlaygroundTool(command: string) {
    setActiveCommand(command);
    setInput(browserSamples[command] ?? "");
    setOutput("");
    setRunError("");
  }

  return (
    <>
      <section className="playground-section" id="playground">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> Try it locally</p>
            <h2>Play with the everyday tools.</h2>
          </div>
          <p className="section-intro">
            Pick a utility, change the input, and run it right in your browser.
            Nothing is sent to a server.
          </p>
        </div>

        <div className="playground-card">
          <div className="playground-toolbar">
            <label htmlFor="playground-tool">Utility</label>
            <select
              id="playground-tool"
              value={activeCommand}
              onChange={(event) => selectPlaygroundTool(event.target.value)}
            >
              {runnableTools.map((tool) => (
                <option key={tool.command} value={tool.command}>
                  {tool.title}
                </option>
              ))}
            </select>
            {activeCommand === "case-convert" && (
              <>
                <label htmlFor="case-style">Style</label>
                <select
                  id="case-style"
                  value={caseStyle}
                  onChange={(event) =>
                    setCaseStyle(event.target.value as typeof caseStyle)
                  }
                >
                  {["snake", "camel", "pascal", "kebab", "constant", "title", "upper", "lower"].map(
                    (style) => (
                      <option key={style} value={style}>{style}</option>
                    ),
                  )}
                </select>
              </>
            )}
            <button className="button button-dark run-button" onClick={runTool} disabled={isRunning}>
              {isRunning ? "Running…" : "Run utility"} <span aria-hidden="true">↗</span>
            </button>
          </div>

          <div className="playground-editors">
            <label className="editor-panel">
              <span className="editor-label"><span>INPUT</span><span>Sample data</span></span>
              <textarea
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  setOutput("");
                  setRunError("");
                }}
                spellCheck={false}
                aria-label={`Input for ${activeTool.title}`}
              />
            </label>
            <div className="editor-panel output-panel">
              <div className="editor-label">
                <span>OUTPUT</span>
                <button
                  className="text-button"
                  type="button"
                  disabled={!output}
                  onClick={() => void copyText(output, "Output")}
                >
                  Copy result
                </button>
              </div>
              <pre className={runError ? "output-error" : ""} aria-live="polite">
                {runError || output || "Your result will appear here."}
              </pre>
            </div>
          </div>
          <p className="playground-footnote">
            Browser demo only: this uses JavaScript in your browser, not the Python package.
            See each utility’s Python example below for the package’s actual API.
          </p>
        </div>
      </section>

      <section className="catalog-section" id="utilities">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> The complete toolbox</p>
            <h2>53 small jobs, one install.</h2>
          </div>
          <p className="section-intro">
            Each utility has a sample input and output, plus copy-ready CLI and
            Python examples. Some features need optional extras.
          </p>
        </div>

        <div className="catalog-controls">
          <label className="search-field">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Find a utility..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search utilities"
            />
            <kbd>/</kbd>
          </label>
          <p className="result-count">{filteredTools.length} utilities</p>
        </div>

        <div className="category-filters" aria-label="Filter by category">
          {toolGroups.map((group) => (
            <button
              key={group}
              className={`filter-chip${activeGroup === group ? " filter-chip-active" : ""}`}
              onClick={() => setActiveGroup(group)}
              aria-pressed={activeGroup === group}
            >
              {group}
            </button>
          ))}
        </div>

        {filteredTools.length ? (
          <div className="tool-grid">
            {filteredTools.map((tool) => {
              const canTry = browserRunnableTools.has(tool.command);
              const example = usageExamples[tool.command];
              return (
                <article className="tool-card" key={tool.command}>
                  <div className="tool-card-heading">
                    <div>
                      <p className="tool-group">{tool.group}</p>
                      <h3>{tool.title}</h3>
                    </div>
                    {canTry ? (
                      <button className="try-button" onClick={() => chooseTool(tool)}>
                        Try it <span aria-hidden="true">↗</span>
                      </button>
                    ) : (
                      <span className="tool-index">{tool.command}</span>
                    )}
                  </div>
                  <p className="tool-description">{tool.description}</p>

                  <div className="example-block">
                    <div className="example-heading">
                      <span>TERMINAL</span>
                      <button
                        className="text-button"
                        type="button"
                        onClick={() => void copyText(tool.cli, "Command")}
                      >
                        Copy
                      </button>
                    </div>
                    <code>{tool.cli}</code>
                  </div>

                  <div className="io-example">
                    <div className="io-example-panel">
                      <p>INPUT / SYNTAX</p>
                      <pre>{example.input}</pre>
                    </div>
                    <div className="io-example-panel">
                      <p>{example.outputLabel ?? "EXPECTED OUTPUT"}</p>
                      <pre>{example.output}</pre>
                    </div>
                    {example.note && <p className="io-example-note">{example.note}</p>}
                  </div>

                  {tool.extra && (
                    <p className="extra-note">
                      Optional: <code>pip install &quot;simplutils[{tool.extra}]&quot;</code>
                    </p>
                  )}

                  <details className="python-example">
                    <summary>Python example <span aria-hidden="true">＋</span></summary>
                    <div className="example-block python-block">
                      <div className="example-heading">
                        <span>PYTHON</span>
                        <button
                          className="text-button"
                          type="button"
                          onClick={(event) => {
                            event.preventDefault();
                            void copyText(
                              `import simplutils as su\n${tool.python}`,
                              "Python example",
                            );
                          }}
                        >
                          Copy
                        </button>
                      </div>
                      <code>import simplutils as su{"\n"}{tool.python}</code>
                    </div>
                  </details>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <span aria-hidden="true">∅</span>
            <p>No utilities match that search. Try another term or category.</p>
          </div>
        )}
      </section>
      <div className="copy-status" aria-live="polite">{copyMessage}</div>
    </>
  );
}
