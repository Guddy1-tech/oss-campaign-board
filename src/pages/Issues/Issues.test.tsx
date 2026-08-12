import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import { describe, expect, it } from "vitest"

import Issues from "./Issues"

function renderIssues() {
  return render(
    <MemoryRouter>
      <Issues />
    </MemoryRouter>,
  )
}

describe("Issues page", () => {
  it("renders the issue heading", () => {
    renderIssues()

    expect(
      screen.getByRole("heading", {
        name: /find issues to work on/i,
      }),
    ).toBeInTheDocument()
  })

  it("renders available issues", () => {
    renderIssues()

    expect(
      screen.getByText("Create responsive navigation"),
    ).toBeInTheDocument()

    expect(
      screen.getByText("Implement campaign search"),
    ).toBeInTheDocument()
  })

  it("filters issues by search term", async () => {
    const user = userEvent.setup()

    renderIssues()

    const searchInput = screen.getByRole("searchbox", {
      name: /search issues/i,
    })

    await user.type(searchInput, "navigation")

    expect(
      screen.getByText("Create responsive navigation"),
    ).toBeInTheDocument()

    expect(
      screen.queryByText("Implement campaign search"),
    ).not.toBeInTheDocument()
  })

  it("filters issues by difficulty", async () => {
    const user = userEvent.setup()

    renderIssues()

    await user.click(
      screen.getByRole("button", {
        name: "Advanced",
      }),
    )

    expect(
      screen.getByText("Add accessible modal component"),
    ).toBeInTheDocument()

    expect(
      screen.queryByText("Create responsive navigation"),
    ).not.toBeInTheDocument()
  })

it("filters issues by technology", async () => {
  const user = userEvent.setup()

  renderIssues()

  await user.click(
    screen.getByRole("button", {
      name: "React",
    }),
  )

  expect(
    screen.getByText("Create responsive navigation"),
  ).toBeInTheDocument()

  expect(
    screen.getByText("Implement campaign search"),
  ).toBeInTheDocument()
})
  it("can clear applied filters", async () => {
    const user = userEvent.setup()

    renderIssues()

    await user.click(
      screen.getByRole("button", {
        name: "Advanced",
      }),
    )

    await user.click(
      screen.getByRole("button", {
        name: /clear filters/i,
      }),
    )

    expect(
      screen.getByText("Create responsive navigation"),
    ).toBeInTheDocument()

    expect(
      screen.getByText("Implement campaign search"),
    ).toBeInTheDocument()
  })
})