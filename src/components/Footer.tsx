import {IconMail, IconBrandLinkedin, IconBrandGithub, IconBrandYoutube} from '@tabler/icons-react';
import {ActionIcon, Container, Group, Divider, Text} from '@mantine/core';

export function Footer() {
    return (
        <div>
            <Divider />
            <Container py="xl">
                <Group grow justify="space-between">
                    <Text c="dimmed">
                        © 2026 Amie Binan. Built with React and Mantine.
                    </Text>
                    <Group gap={0} justify="flex-end" wrap="nowrap">
                        <ActionIcon
                            size="lg"
                            color="gray"
                            variant="subtle"
                            aria-label="LinkedIn"
                            component="a"
                            href="https://www.linkedin.com/in/amie-binan/"
                            target="_blank"
                        >
                            <IconBrandLinkedin size={24} stroke={1.5} />
                        </ActionIcon>
                        <ActionIcon
                            size="lg"
                            color="gray"
                            variant="subtle"
                            aria-label="GitHub"
                            component="a"
                            href="https://github.com/Flippyfun02"
                            target="_blank"
                        >
                            <IconBrandGithub size={24} stroke={1.5} />
                        </ActionIcon>
                        <ActionIcon
                            size="lg"
                            color="gray"
                            variant="subtle"
                            aria-label="Instagram"
                        >
                            <IconMail size={24} stroke={1.5} />
                        </ActionIcon>
                    </Group>
                </Group>
            </Container>
        </div>
    );
}