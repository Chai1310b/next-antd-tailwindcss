import React from 'react'
import { Card, Button, Space, Tag, Alert, Typography, Divider, Row, Col } from 'antd'
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined
} from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <Title level={1} className="text-center mb-8">
          Page de Test
        </Title>

        <Row gutter={[16, 16]}>
          {/* Card 1: Buttons */}
          <Col xs={24} md={12}>
            <Card title="Boutons" className="shadow-lg">
              <Space direction="vertical" className="w-full">
                <Button type="primary" block>
                  Bouton Principal
                </Button>
                <Button type="default" block>
                  Bouton par Défaut
                </Button>
                <Button type="dashed" block>
                  Bouton en Pointillés
                </Button>
                <Button danger block>
                  Bouton Danger
                </Button>
              </Space>
            </Card>
          </Col>

          {/* Card 2: Tags */}
          <Col xs={24} md={12}>
            <Card title="Tags & Labels" className="shadow-lg">
              <Space wrap>
                <Tag color="success">Succès</Tag>
                <Tag color="processing">En cours</Tag>
                <Tag color="error">Erreur</Tag>
                <Tag color="warning">Avertissement</Tag>
                <Tag color="default">Par défaut</Tag>
                <Tag color="blue">Bleu</Tag>
                <Tag color="purple">Violet</Tag>
                <Tag color="magenta">Magenta</Tag>
              </Space>
            </Card>
          </Col>

          {/* Card 3: Alerts */}
          <Col xs={24}>
            <Card title="Alertes" className="shadow-lg">
              <Space direction="vertical" className="w-full">
                <Alert
                  message="Succès"
                  description="Opération réussie avec succès !"
                  type="success"
                  showIcon
                  icon={<CheckCircleOutlined />}
                />
                <Alert
                  message="Information"
                  description="Voici une information importante."
                  type="info"
                  showIcon
                  icon={<InfoCircleOutlined />}
                />
                <Alert
                  message="Avertissement"
                  description="Attention, ceci est un avertissement."
                  type="warning"
                  showIcon
                  icon={<ExclamationCircleOutlined />}
                />
                <Alert
                  message="Erreur"
                  description="Une erreur est survenue."
                  type="error"
                  showIcon
                  icon={<CloseCircleOutlined />}
                />
              </Space>
            </Card>
          </Col>

          {/* Card 4: Tailwind CSS Examples */}
          <Col xs={24}>
            <Card title="Exemples Tailwind CSS" className="shadow-lg">
              <div className="space-y-4">
                <div className="bg-blue-500 text-white p-4 rounded-lg">
                  <Text className="text-white font-bold">Fond bleu avec texte blanc</Text>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-lg">
                  <Text className="text-white font-bold">Dégradé de couleurs</Text>
                </div>
                <div className="flex justify-between items-center bg-gray-200 p-4 rounded-lg">
                  <Text>Flexbox avec espacement</Text>
                  <Button type="primary" size="small">Action</Button>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-red-200 p-4 rounded text-center">1</div>
                  <div className="bg-green-200 p-4 rounded text-center">2</div>
                  <div className="bg-yellow-200 p-4 rounded text-center">3</div>
                </div>
              </div>
            </Card>
          </Col>

          {/* Card 5: Typography */}
          <Col xs={24}>
            <Card title="Typographie" className="shadow-lg">
              <Title level={2}>Titre niveau 2</Title>
              <Title level={3}>Titre niveau 3</Title>
              <Title level={4}>Titre niveau 4</Title>
              <Paragraph>
                Ceci est un paragraphe normal. <Text strong>Ce texte est en gras.</Text>{' '}
                <Text italic>Ce texte est en italique.</Text>{' '}
                <Text underline>Ce texte est souligné.</Text>{' '}
                <Text code>Ce texte est du code.</Text>
              </Paragraph>
              <Paragraph>
                <Text type="secondary">Texte secondaire</Text> |{' '}
                <Text type="success">Texte de succès</Text> |{' '}
                <Text type="warning">Texte d'avertissement</Text> |{' '}
                <Text type="danger">Texte de danger</Text>
              </Paragraph>
            </Card>
          </Col>
        </Row>

        <Divider />

        <div className="text-center">
          <Text type="secondary">
            Page de test - Next.js + Ant Design + Tailwind CSS
          </Text>
        </div>
      </div>
    </div>
  )
}
