import { expect, test } from "vitest";
import { cleanup, fireEvent, getByRole, screen } from "@testing-library/react";
import { setup } from "./fixtures/fixtures";

// Mint is paused on mainnet (tests run as PUBLIC); restore the submit flow here when it is re-enabled.
test("mint is paused on mainnet", async () => {
  setup({
    xlmBalance: 20,
    usdcBalance: 1000,
    cusdBalance: 1000,
    txFails: false,
  });

  await fireEvent.click(
    await getByRole(await screen.findByTestId("header"), "button", {
      name: "Sign In",
    }),
  );

  const input = await screen.findByRole("textbox");
  fireEvent.change(input, { target: { value: "500" } });

  const pausedButton = await getByRole(
    await screen.findByTestId("swap"),
    "button",
    {
      name: "Minting is paused",
    },
  );
  expect((pausedButton as HTMLButtonElement).disabled).toBe(true);
  expect(screen.queryByText("Mint status")).toBeNull();
});

test.skip("failed mint transaction", async () => {
  setup({
    xlmBalance: 20,
    usdcBalance: 1000,
    cusdBalance: 1000,
    txFails: true,
  });

  const signInButton = await getByRole(
    await screen.findByTestId("header"),
    "button",
    {
      name: "Sign In",
    },
  );
  await fireEvent.click(signInButton);
  // input swap transacton value
  const input = await screen.findByRole("textbox");
  fireEvent.change(input, { target: { value: "23" } });
  expect((input as HTMLInputElement).value).toBe("23");

  // click mint to submit transaction and open dialog
  const mintButton = await getByRole(
    await screen.findByTestId("swap"),
    "button",
    {
      name: "Mint",
    },
  );
  await fireEvent.click(mintButton);

  // dialog open, tx in progress

  cleanup();
});
