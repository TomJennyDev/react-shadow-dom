import { Button, Card, Text, Badge, Group, Stack, Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useEffect, useRef, useState } from 'react';

export const MantineCard = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | undefined>();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Find portal container in shadow root
    if (cardRef.current) {
      const shadowRoot = cardRef.current.getRootNode() as ShadowRoot;
      if (shadowRoot && shadowRoot.getElementById) {
        const portal = shadowRoot.getElementById('mantine-portal');
        if (portal) {
          setPortalTarget(portal);
        }
      }
    }
  }, []);

  return (
    <div ref={cardRef}>
      <Modal 
        opened={opened} 
        onClose={close} 
        title="Mantine Modal Test" 
        centered
        portalProps={portalTarget ? { target: portalTarget } : undefined}
        styles={{
          overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(3px)'
          },
          content: {
            backgroundColor: '#fff'
          },
          header: {
            backgroundColor: '#fff'
          },
          body: {
            backgroundColor: '#fff'
          }
        }}
      >
        <Text size="sm" mb="md">
          This is a Mantine v7 Modal rendered in Shadow DOM! 🎉
        </Text>
        <Stack gap="sm">
          <Text size="sm">
            Modal features:
          </Text>
          <ul style={{ paddingLeft: '1.5rem' }}>
            <li>Backdrop overlay</li>
            <li>Close button</li>
            <li>Centered positioning</li>
            <li>Smooth animations</li>
          </ul>
          <Group justify="flex-end" mt="md">
            <Button variant="light" onClick={close}>Close</Button>
            <Button onClick={close}>Got it!</Button>
          </Group>
        </Stack>
      </Modal>

      <Card shadow="sm" padding="lg" radius="md" withBorder style={{ maxWidth: 400 }}>
        <Card.Section>
          <div style={{ 
            height: 160, 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Text size="xl" fw={700} c="white">Mantine Component</Text>
          </div>
        </Card.Section>

        <Group justify="space-between" mt="md" mb="xs">
          <Text fw={500}>Using Real Mantine UI</Text>
          <Badge color="pink" variant="light">
            Protected
          </Badge>
        </Group>

        <Text size="sm" c="dimmed" mb="md">
          This card uses <Text component="span" fw={600} c="grape">Mantine UI</Text> components in the main Shadow DOM, isolated from Bootstrap CSS.
        </Text>

        <Stack gap="sm">
          <Button color="violet" fullWidth radius="md" onClick={open}>
            Open Modal Test
          </Button>
          <Button variant="light" color="grape" fullWidth radius="md">
            Light Variant
          </Button>
          <Button variant="outline" color="indigo" fullWidth radius="md">
            Outline Variant
          </Button>
        </Stack>

        <Group mt="md" gap="xs">
          <Badge size="lg" variant="gradient" gradient={{ from: 'blue', to: 'cyan' }}>
            Gradient Badge
          </Badge>
          <Badge size="lg" color="teal">
            Regular Badge
          </Badge>
        </Group>
      </Card>
    </div>
  );
};
