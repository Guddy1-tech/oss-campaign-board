import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import ApplicationModal from "./ApplicationModal"

describe("ApplicationModal", () => {
  it("renders the issue title", () => {
    render(
      <ApplicationModal
        issueTitle="Create responsive navigation"
        onClose={vi.fn()}
        onSubmitted={vi.fn()}
      />,
    )

    expect(
      screen.getByRole("heading", {
        name: /apply to work on this issue/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText("Create responsive navigation"),
    ).toBeInTheDocument()
  })

  it("shows validation error when submitted without a message", async () => {
    const user = userEvent.setup()

    render(
      <ApplicationModal
        issueTitle="Create responsive navigation"
        onClose={vi.fn()}
        onSubmitted={vi.fn()}
      />,
    )

    await user.click(
      screen.getByRole("button", {
        name: /submit application/i,
      }),
    )

    expect(
      screen.getByRole("alert"),
    ).toHaveTextContent(
      "Please explain why you want to work on this issue.",
    )
  })

  it("submits a valid application", async () => {
    const user = userEvent.setup()
    const onSubmitted = vi.fn()

    render(
      <ApplicationModal
        issueTitle="Create responsive navigation"
        onClose={vi.fn()}
        onSubmitted={onSubmitted}
      />,
    )

    const messageInput = screen.getByRole("textbox", {
      name: /why would you like to work on this issue/i,
    })

    await user.type(
      messageInput,
      "I can implement the responsive navigation using React and Tailwind CSS.",
    )

    await user.click(
      screen.getByRole("button", {
        name: /submit application/i,
      }),
    )

    expect(onSubmitted).toHaveBeenCalledTimes(1)
  })

  it("calls onClose when cancel is clicked", async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()

    render(
      <ApplicationModal
        issueTitle="Create responsive navigation"
        onClose={onClose}
        onSubmitted={vi.fn()}
      />,
    )

    await user.click(
      screen.getByRole("button", {
        name: /cancel/i,
      }),
    )

    expect(onClose).toHaveBeenCalledTimes(1)
  })
})