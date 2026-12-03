import { afterEach, expect, test } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemberList } from "@/app/components/MemberDistributions";

afterEach(cleanup);

const renderList = (members: string[]) =>
  render(<MemberList members={members} network="TESTNET" percentageOfYield="45.00" shareOfYield="1 cUSD" />);

test("shows the empty state when no members are registered", () => {
  renderList([]);
  expect(screen.getByText("No projects registered yet")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Submit Project" })).toBeTruthy();
});

test("names known treasuries and falls back to the address for unknown ones", () => {
  renderList(["GB3CBOD6SB556HEQ2LSG6LMIICYMRDN7ALAIOCAJDXO3Z433SNBUCQDT", "GD7XO3ZI3UDRDEBSDCR556EQU7OFOINE7RMSHCOCXWHXZNO2U4DTXJ2T"]);
  expect(screen.getByText("AYNI Skate Project")).toBeTruthy();
  expect(screen.getByText("GD7XO3...2T")).toBeTruthy();
  expect(screen.getAllByRole("link", { name: "Website" })).toHaveLength(1);
  expect(screen.queryByText("No projects registered yet")).toBeNull();
});
