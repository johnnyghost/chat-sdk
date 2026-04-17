/** @jsxImportSource chat */
import { Actions, Button, Card, Divider, CardText as Text } from "chat";

export const InteractiveCard = (
  <Card title="Welcome!">
    <Text>I'm now listening to this thread. Try clicking a button:</Text>
    <Divider />
    <Actions>
      <Button id="hello" style="primary">
        Say Hello
      </Button>
      <Button id="info">Show Info</Button>
    </Actions>
  </Card>
);
