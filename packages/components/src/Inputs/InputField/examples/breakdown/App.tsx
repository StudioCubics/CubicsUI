"use client"; // Doesnt have to be a client component
// im just using it for the useDisclosure and useState.

import {
  Button,
  Flex,
  type FlexProps,
  InputField,
  TextInput,
} from "@cubicsui/components";
import { useDisclosure } from "@cubicsui/hooks";
import { cn } from "@cubicsui/utils";
import { useState } from "react";

export default function App() {
  const { open: isError, handleToggle: handleErrToggle } = useDisclosure();
  const { open: isFW, handleToggle: handleFWToggle } = useDisclosure();
  const { open: isDP, handleToggle: handleDPToggle } = useDisclosure();
  const [label, setLabel] = useState("This is the label");
  return (
    <Flex column p={3} gap={3}>
      <Flex>
        <InputField
          label={label}
          beforeSurface={<SlotIdentifier>beforeSurface</SlotIdentifier>}
          afterSurface={<SlotIdentifier>afterSurface</SlotIdentifier>}
          startAdornment={<SlotIdentifier>start</SlotIdentifier>}
          endAdornment={<SlotIdentifier>end</SlotIdentifier>}
          inputId="AUniqueIdMatchingTheInputElement"
          error={cn(isError && "This is an error")}
          helperText={cn(!isError && "This is a helper text")}
          fullWidth={isFW}
          disablePadding={isDP}
        >
          {({ createRipple }) => (
            <SlotIdentifier // This can be an <input/> element
              // or a wrapper containing the <input/> element
              bg={"secondaryAlpha"}
              onClick={createRipple}
              flex={"1"} //Make sure to set the children to grow
              // so that it works properly with fullWidth
            >
              Children triggers ripple
            </SlotIdentifier>
          )}
        </InputField>
      </Flex>
      <hr />
      <Flex gap={3} wrap>
        <TextInput
          fullWidth
          label={"Modify the label here"}
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
        <Button variant="outlined" onClick={handleErrToggle}>
          Show {isError ? "Helper Text" : "Error"}
        </Button>
        <Button
          variant={isFW ? "contained" : "outlined"}
          onClick={handleFWToggle}
        >
          fullWidth
        </Button>
        <Button
          variant={isDP ? "contained" : "outlined"}
          onClick={handleDPToggle}
        >
          disablePadding
        </Button>
      </Flex>
    </Flex>
  );
}

function SlotIdentifier(props: FlexProps) {
  return <Flex bg={"primaryAlpha"} centerContent {...props} />;
}
