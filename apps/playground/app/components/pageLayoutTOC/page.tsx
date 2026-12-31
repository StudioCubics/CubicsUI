import {
  Card,
  type CardProps,
  PageLayout,
  type PageLayoutTOCProps,
} from "@cubicsui/components";
import { SamplePageLayoutTOC } from "./utils";

function SampleWrapper(props: CardProps) {
  return (
    <Card
      disablePadding
      removeBg
      fixedHeight="700px"
      variant="outlined"
      {...props}
    />
  );
}

export default function Page() {
  return (
    <PageLayout
      id={"PageLayoutTOC-ExamplePage"}
      title={<code>{"<PageLayoutTOC/>"}</code>}
      persistScrollPosition
      collapseHeaderOnScroll
    >
      <h2>Sample</h2>
      <p>Card height is 700px and width is 100%</p>
      <SampleWrapper>
        <SamplePageLayoutTOC id={"Sample"} />
      </SampleWrapper>

      <h2>Sizes</h2>
      <p>Card height is 700px and width is 100%</p>
      {(["xs", "sm", "md", "lg", "xl"] as PageLayoutTOCProps["size"][]).map(
        (s) => (
          <div className={"row_separator column"} key={s}>
            <h3>{s}</h3>
            <SampleWrapper>
              <SamplePageLayoutTOC size={s} id={`${s}`} />
            </SampleWrapper>
          </div>
        ),
      )}
      <h2>
        <code>collapseHeaderOnScroll</code>
      </h2>
      <p>Card height is 700px and width is 100%</p>
      <SampleWrapper>
        <SamplePageLayoutTOC
          collapseHeaderOnScroll
          id={`collapseHeaderOnScroll`}
        />
      </SampleWrapper>
    </PageLayout>
  );
}
