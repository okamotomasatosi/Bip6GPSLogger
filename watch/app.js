import { log } from '@zos/utils'

const logger = log.getLogger('bip6-gps-logger.app')

App({
  onCreate() {
    logger.log('app onCreate')
  },
  onDestroy() {
    logger.log('app onDestroy')
  },
})
