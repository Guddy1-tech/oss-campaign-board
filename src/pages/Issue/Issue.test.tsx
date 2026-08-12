import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { describe, expect, it } from "vitest"

import Issue from "./Issue"

function renderIssue() {
  return render(
    <MemoryRouter initialEntries={["/issues/issue-1"]}>
      <Routes>
        <Route path="/issues/:id" element={<Issue />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe("Issue page", () => {
  it("renders the issue details", () => {
    renderIssue()

    expect(
      screen.getByRole("heading", {
        name: "Create responsive navigation",
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(/apply to work on this issue/i),
    ).toBeInTheDocument()
  })

  it("opens the application modal", async () => {
    const user = userEvent.setup()

    renderIssue()

    await user.click(
      screen.getByRole("button", {
        name: /apply to work/i,
      }),
    )

    expect(
      screen.getByRole("dialog"),
    ).toBeInTheDocument()

    expect(
      screen.getByRole("heading", {
        name: /apply to work on this issue/i,
      }),
    ).toBeInTheDocument()
  })

  it("submits an application", async () => {
    const user = userEvent.setup()

    renderIssue()

    await user.click(
      screen.getByRole("button", {
        name: /apply to work/i,
      }),
    )

    const messageInput = screen.getByRole("textbox", {
      name: /why would you like to work on this issue/i,
    })

    await user.type(
      messageInput,
      "I can implement this feature with React and Tailwind CSS.",
    )

    await user.click(
      screen.getByRole("button", {
        name: /submit application/i,
      }),
    )

    expect(
      screen.getByRole("button", {
        name: /application submitted/i,
      }),
    ).toBeInTheDocument()
  })
})