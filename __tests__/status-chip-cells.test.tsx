import { CAP_INGEST_STATUS } from "@/app/apis/catalog/hca-atlas-tracker/common/entities";
import { Chip } from "@/app/components/Form/components/Input/inputComponent/Chip/chip";
import { CAPCell } from "@/app/components/Table/components/TableCell/components/CAPCell/capCell";
import { CAPIngestStatusCell } from "@/app/components/Table/components/TableCell/components/CAPIngestStatusCell/capIngestStatusCell";
import { type Props as CAPIngestStatusCellProps } from "@/app/components/Table/components/TableCell/components/CAPIngestStatusCell/entities";
import { ReleaseDateCell } from "@/app/components/Table/components/TableCell/components/ReleaseDateCell/releaseDateCell";
import { ValidationStatusChipCell } from "@/app/components/Table/components/TableCell/components/ValidationStatusCell/components/ValidationStatusChipCell/validationStatusChipCell";
import { getChip, renderWithTheme } from "@/testing/chips";
import { withConsoleErrorHiding } from "@/testing/utils";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom";
import { screen } from "@testing-library/react";
import { createRef, type JSX } from "react";

/**
 * Renders the CAP ingest status cell for a row with the given status.
 * @param capIngestStatus - Row's CAP ingest status.
 * @returns The cell element.
 */
function capIngestStatusCell(capIngestStatus: CAP_INGEST_STATUS): JSX.Element {
  const props = {
    row: { original: { capIngestStatus } },
  } as unknown as CAPIngestStatusCellProps;
  return <CAPIngestStatusCell {...props} />;
}

describe("CAPIngestStatusCell", () => {
  it("draws Published with the successDark colours", () => {
    renderWithTheme(capIngestStatusCell(CAP_INGEST_STATUS.PUBLISHED));
    expect(getChip("Published")).toHaveStyle({
      backgroundColor: PALETTE.SUCCESS_DARK,
      color: PALETTE.SUCCESS_LIGHT,
    });
  });

  it("draws CAP Validation Failed as an error status chip", () => {
    renderWithTheme(
      capIngestStatusCell(CAP_INGEST_STATUS.CAP_VALIDATION_FAILED),
    );
    expect(getChip("CAP Validation Failed")).toHaveStyle({
      backgroundColor: PALETTE.ALERT_LIGHT,
      color: PALETTE.ALERT_MAIN,
    });
  });

  it("gives Info Required its tooltip", () => {
    renderWithTheme(capIngestStatusCell(CAP_INGEST_STATUS.INFO_REQUIRED));
    expect(
      screen.getByLabelText("Set the Reprocessed Status to continue"),
    ).toContainElement(getChip("Info Required"));
  });
});

describe("ValidationStatusChipCell", () => {
  it("draws its label and colour, with the error message as its tooltip", () => {
    renderWithTheme(
      <ValidationStatusChipCell
        color="error"
        errorMessage="Checksum mismatch"
        label="Integrity failed"
      />,
    );
    expect(getChip("Integrity failed")).toHaveStyle({
      backgroundColor: PALETTE.ALERT_LIGHT,
      color: PALETTE.ALERT_MAIN,
    });
    expect(screen.getByLabelText("Checksum mismatch")).toContainElement(
      getChip("Integrity failed"),
    );
  });
});

describe("ReleaseDateCell", () => {
  it("draws an info Draft chip when there is no release date", () => {
    renderWithTheme(<ReleaseDateCell publishedAt={null} />);
    expect(getChip("Draft")).toHaveStyle({
      backgroundColor: PALETTE.INFO_LIGHT,
      color: PALETTE.INFO_MAIN,
    });
  });

  it("shows the release date when there is one", () => {
    renderWithTheme(<ReleaseDateCell publishedAt="2026-02-03T04:05:06Z" />);
    expect(screen.getByText("2026-02-03")).toBeInTheDocument();
    expect(document.querySelector(".MuiChip-root")).toBeNull();
  });
});

describe("CAPCell", () => {
  it("draws a default Not Required chip when CAP isn't required", () => {
    renderWithTheme(
      <CAPCell
        capIngestStatus={CAP_INGEST_STATUS.NOT_REQUIRED}
        capUrl={null}
      />,
    );
    expect(getChip("Not Required")).toHaveStyle({
      backgroundColor: PALETTE.SMOKE_MAIN,
      color: PALETTE.INK_LIGHT,
    });
  });

  it("draws an info TODO chip when there is no CAP link", () => {
    renderWithTheme(<CAPCell capUrl={null} />);
    expect(getChip("TODO")).toHaveStyle({
      backgroundColor: PALETTE.INFO_LIGHT,
      color: PALETTE.INFO_MAIN,
    });
  });

  it("links to CAP when there is a CAP link", () => {
    renderWithTheme(<CAPCell capUrl="https://celltype.info/project/1" />);
    expect(screen.getByRole("link", { name: "CAP" })).toHaveAttribute(
      "href",
      "https://celltype.info/project/1",
    );
  });
});

describe("Chip form input", () => {
  it("draws its view props and passes its ref to the chip's root", () => {
    const ref = createRef<HTMLDivElement>();
    renderWithTheme(
      <Chip
        ref={ref}
        viewProps={{ color: "successDark", label: "Published" }}
      />,
    );
    expect(getChip("Published")).toHaveStyle({
      backgroundColor: PALETTE.SUCCESS_DARK,
      color: PALETTE.SUCCESS_LIGHT,
    });
    expect(ref.current).toBe(getChip("Published"));
  });

  it("throws when rendered without view props", async () => {
    await withConsoleErrorHiding(async () => {
      expect(() => renderWithTheme(<Chip />)).toThrow(
        "Chip input rendered without view props",
      );
    });
  });
});
