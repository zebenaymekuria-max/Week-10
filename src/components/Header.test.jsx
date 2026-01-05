import Header from "./Header"
import renderer from "react-test-renderer"

test("matches snapshot", () => {
  const tree = renderer.create(<Header title="My App" />).toJSON()
  expect(tree).toMatchSnapshot()
})
