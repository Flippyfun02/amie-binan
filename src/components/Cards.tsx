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
    Image,
    Box,
    ActionIcon,
} from "@mantine/core";
import type { ExperienceProps, ProjectProps } from "../types.ts";
import {IconExternalLink, IconCode} from "@tabler/icons-react"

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

export function ProjectCard({ project }: { project: ProjectProps }) {
    return (
        <Card shadow="sm" padding="lg" withBorder>
            <Card.Section>
                { project.image ? (
                    <Image
                        src={project.image}
                        height={250}
                        alt={project.title}
                    />
                ) : (
                    <Center bg="red.0" h={250}>
                        <IconCode stroke={2} size={100} color="var(--mantine-color-red-5)" />
                    </Center>
                )}

            </Card.Section>
            <Stack>
                <Group justify="space-between">
                    <Title order={3} mt="md">{project.title}</Title>
                    { project.url && (
                        <ActionIcon
                            component="a"
                            href={project.url}
                            target="_blank"
                            variant="subtle"
                        >
                            <IconExternalLink stroke={2} />
                        </ActionIcon>
                    )}
                </Group>
                <Text size="sm" c="dimmed">{project.description}</Text>
                <OverflowList
                    data={project.skills}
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

        </Card>
    )
}