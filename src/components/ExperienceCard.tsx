import {
    Badge,
    Card,
    Center,
    Group,
    HoverCard,
    OverflowList,
    Stack,
    Text,
    ThemeIcon,
    Title,
} from "@mantine/core";
import type { ExperienceProps } from "../types.ts";

export function ExperienceCard({ e }: { e: ExperienceProps }) {
    const Icon = e.icon;
    return (
        <Card withBorder p="xl">
            <Group align="flex-start" gap="lg">
                <ThemeIcon variant="light" size={40}>
                    <Icon size={24} />
                </ThemeIcon>
                <Stack gap="xs" style={{ flex: 1 }}>
                    <Group justify="space-between">
                        <Title order={3}>{e.title}</Title>
                        <Text size="sm" c="dimmed">{e.duration}</Text>
                    </Group>
                    <Text size="sm" c="dimmed">{e.organization}</Text>
                    <Text size="sm" c="dimmed">{e.description}</Text>
                    <OverflowList
                        data={e.skills}
                        gap={4}
                        renderItem={(item, index) => <Badge variant="secondary" key={index}>{item}</Badge>}
                        renderOverflow={(items) => (
                            <Center>
                                <HoverCard>
                                    <HoverCard.Target>
                                        <Badge variant="secondary">+{items.length} more</Badge>
                                    </HoverCard.Target>
                                    <HoverCard.Dropdown>
                                        {items.map((item, index) => (
                                            <div key={index}>{item}</div>
                                        ))}
                                    </HoverCard.Dropdown>
                                </HoverCard>
                            </Center>
                        )}
                    />
                </Stack>
            </Group>
        </Card>
    )
}