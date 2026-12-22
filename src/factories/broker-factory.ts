import config from 'config';
import { KafkaBroker } from '../config/kafka';
import { MessageBroker } from '../types/broker';
import logger from '../config/logger';

let broker: MessageBroker | null = null;

export const createMessageBroker = (): MessageBroker => {
    logger.info('connecting to kafka broker...');
    // singleton
    if (!broker) {
        broker = new KafkaBroker('notification-service', [
            config.get('kafka.broker'),
        ]);
    }
    return broker;
};
