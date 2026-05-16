import {Anchor, AppShell, Burger, Group, NavLink, Title} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Footer } from './Footer';
import classes from '../Theme.module.css';

export function Navbar({ children }: { children?: React.ReactNode }) {
    const [opened, { toggle }] = useDisclosure();

    return (
        <AppShell
            header={{ height: 60 }}
            navbar={{ width: 300, breakpoint: 'sm', collapsed: { desktop: true, mobile: !opened } }}
            padding={0}
        >
            <AppShell.Header>
                <Group h="100%" px="4rem">
                    <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
                    <Group justify="space-between" style={{ flex: 1 }}>
                        <Title order={3}>
                            <span style={{ color: 'var(--mantine-color-red-5)' }}>Amie</span> Binan
                        </Title>
                        <Group ml="xl" gap={0} visibleFrom="sm">
                            <Anchor href="#about" px="sm" className={classes.navLink}>About</Anchor>
                            <Anchor href="#experience" px="sm" className={classes.navLink}>Experience</Anchor>
                            <Anchor href="#projects" px="sm" className={classes.navLink}>Projects</Anchor>
                            <Anchor href="#skills" px="sm" className={classes.navLink}>Skills</Anchor>
                            <Anchor href="#courses" px="sm" className={classes.navLink}>Courses</Anchor>
                        </Group>
                    </Group>
                </Group>
            </AppShell.Header>

            <AppShell.Navbar py="md" px="2rem">
                <NavLink label="About" href="#about" />
                <NavLink label="Experience" href="#officers" />
                <NavLink label="Skills" href="#events"/>
                <NavLink label="Courses" href="#connect"/>
            </AppShell.Navbar>

            <AppShell.Main>
                {children}
            </AppShell.Main>
            <Footer />
        </AppShell>
    );
}