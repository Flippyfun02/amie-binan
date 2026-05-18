import {
    Badge,
    Card,
    Center,
    Group,
    HoverCard,
    OverflowList,
    Stack,
    Text,
    Title,
    Image,
    ActionIcon,
    Modal,
    List,
    Button,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from '@mantine/hooks';
import type { ProjectProps } from "../types.ts";
import {IconExternalLink, IconCode, IconBrandGithub} from "@tabler/icons-react"

export function ProjectCard({ project }: { project: ProjectProps }) {
    const [opened, { open, close }] = useDisclosure(false);
    const isMobile = useMediaQuery('(max-width: 50em)');

    return (
        <>
            <Modal.Root
                opened={opened}
                onClose={close}
                size="70%"
                fullScreen={isMobile}
                centered
                px="lg"
            >
                <Modal.Overlay backgroundOpacity={0.55} blur={7} />
                <Modal.Content p="md" style={{ overflow: 'hidden' }}>
                    <Modal.Header align="flex-start" style={{ borderBottom: "1px solid var(--mantine-color-gray-1)" }}>
                        <Modal.Title>
                            <Title order={3}>{project.title}</Title>
                            <Text size="sm" c="dimmed">{project.organization ?? "Personal"}</Text>
                        </Modal.Title>
                        <Modal.CloseButton />
                    </Modal.Header>
                    <Modal.Body style={{ overflowY: 'auto', maxHeight: '70vh' }}>
                        <Stack gap="lg" mt="sm">
                            { project.image ? (
                                <Image
                                    src={project.image}
                                    h='35vh'
                                    alt={project.title}
                                    radius="md"
                                    mx="auto"
                                    style={{ border: '1px solid var(--mantine-color-gray-2)' }}
                                />
                            ) : (
                                <Center
                                    bg="red.0"
                                    w="100%"
                                    h="35vh"
                                    radius="md"
                                    mx="auto"
                                    style={{ border: '1px solid var(--mantine-color-gray-2)' }}
                                >
                                    <IconCode stroke={2} size={100} color="var(--mantine-color-red-5)" />
                                </Center>
                            )}
                            <Stack gap="sm">
                                <Title order={4} pl="sm" style={{ borderLeft: '4px solid var(--mantine-color-red-5)' }}>
                                    About
                                </Title>
                                <Text>{project.description}</Text>
                            </Stack>

                            <Stack gap="sm">
                                <Title order={4} pl="sm" style={{ borderLeft: '4px solid var(--mantine-color-red-5)' }}>
                                    Features
                                </Title>
                                <List>
                                    {project.features.map((item, index) => (
                                        <List.Item key={index}>{item}</List.Item>
                                    ))}
                                </List>
                            </Stack>
                            <Stack gap="sm">
                                <Title order={4} pl="sm" style={{ borderLeft: '4px solid var(--mantine-color-red-5)' }}>
                                    Skills
                                </Title>
                                <OverflowList
                                    data={project.skills}
                                    gap={4}
                                    renderItem={(item, index) => <Badge variant="secondary" size="lg" key={index}>{item}</Badge>}
                                    renderOverflow={(items) => (
                                        <Center>
                                            <HoverCard>
                                                <HoverCard.Target>
                                                    <Badge variant="secondary" size="lg">+{items.length} more</Badge>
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

                            <Group>
                                { project.repo && (
                                    <Button
                                        size="sm"
                                        variant="black"
                                        component="a"
                                        href={project.repo}
                                        target="_blank"
                                    >
                                        <Group gap="xs">
                                            <IconBrandGithub stroke={2} />
                                            View on GitHub
                                        </Group>
                                    </Button>
                                )}
                                { project.url && (
                                    <Button
                                        size="sm"
                                        component="a"
                                        href={project.url}
                                        target="_blank"
                                    >
                                        <Group gap="xs">
                                            <IconExternalLink />
                                            View Live Demo
                                        </Group>
                                    </Button>
                                )}
                            </Group>
                        </Stack>
                    </Modal.Body>
                </Modal.Content>
            </Modal.Root>
            <Card onClick={open} shadow="sm" padding="lg" withBorder>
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
        </>
    )
}