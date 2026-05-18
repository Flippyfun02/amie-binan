import { IconMail, IconBrandLinkedin, IconBrandGithub, IconMailCheck} from '@tabler/icons-react';
import { ActionIcon, Stack, Group, Divider, Text, CopyButton, Tooltip } from '@mantine/core';


export function Footer() {
    return (
        <>
            <Divider />
            <Stack py="xl" px="4rem">
                <Group justify="space-between">
                    <Text c="dimmed">
                        © 2026 Amie Binan. Built with React and Mantine. Photo from Unsplash.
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
                        <CopyButton value="amiebinan@gmail.com" timeout={2000}>
                            {({ copied, copy }) => (
                                <Tooltip label={copied ? 'Copied' : 'Copy'} withArrow position="right">
                                    <ActionIcon color={copied ? 'var(--mantine-color-red-5)' : 'var(--mantine-color-black)'} size="lg" variant="subtle" onClick={copy}>
                                        {copied ? <IconMailCheck size={24} stroke={1.5}/> : <IconMail size={24} stroke={1.5}/>}
                                    </ActionIcon>
                                </Tooltip>
                            )}
                        </CopyButton>
                    </Group>
                </Group>
            </Stack>
        </>
    );
}