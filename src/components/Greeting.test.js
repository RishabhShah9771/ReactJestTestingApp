import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting";
import userEvent from "@testing-library/user-event";

// Below shows how to group the testing suites. for more larger applications.

describe("Greeting Component", () => {
  test("renders hello world from the component", () => {
    // Arrange
    render(<Greeting />);
    //Act
    //..Nothing
    //Assert
    const helloWorldElement = screen.getByText("Hello World!");
    expect(helloWorldElement).toBeInTheDocument();
  });

  test("renders greeting component if the button was not clicked!", () => {
    render(<Greeting />);
    const ChangedElement = screen.getByText("greeting component!", {
      exact: true,
    });
    expect(ChangedElement).toBeInTheDocument();
  });

  test("renders Greeting component if the button was clicked and the text is changed!", () => {
    //Arrange
    render(<Greeting />);
    //Act
    const buttonElement = screen.getByRole("button");
    userEvent.click(buttonElement);
    //Assert
    const outputChanged = screen.getByText("Text Updated!", {
      exact: true,
    });
    expect(outputChanged).toBeInTheDocument();
  });

  test("Does not render Greeting component if the button was clicked!!", () => {
    //Arrange
    render(<Greeting />);
    //Act
    const buttonElement = screen.getByRole("button");
    userEvent.click(buttonElement);
    //Assert
    const outputChanged = screen.queryByText("greeting component!", {
      exact: false,
    });
    expect(outputChanged).toBeNull();
  });
});
