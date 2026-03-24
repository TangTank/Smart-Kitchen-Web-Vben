<script setup lang="ts">
import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';
import { $t } from '@vben/locales';
import { cloneDeep,listToTree } from '@vben/utils';

import { useVbenForm } from '#/adapter/form';

import { recipeTagAdd, recipeTagInfo, recipeTagUpdate ,recipeTagList } from '#/api/sk/recipeTag';
import { modalSchema } from './data';

const emit = defineEmits<{ reload: [] }>();

const isUpdate = ref(false);
const title = computed(() => {
  return isUpdate.value ? $t('pages.common.edit') : $t('pages.common.add');
});

const [BasicForm, formApi] = useVbenForm({
  commonConfig: {
    formItemClass: 'col-span-2',
    labelWidth: 80,
    componentProps: {
      class: 'w-full',
    },
  },
  schema: modalSchema(),
  showDefaultActions: false,
  wrapperClass: 'grid-cols-2',
});

async function setupTreeSelect() {
    const listData = await recipeTagList();
    const treeData = listToTree(listData, { id: 'tagId', pid: 'parentId' });
    formApi.updateSchema([
        {
            fieldName: 'parentId',
            componentProps: {
                treeData,
                treeLine: { showLeafIcon: false },
                fieldNames: { label: 'tagName', value: 'tagId' },
                treeDefaultExpandAll: true,
            },
        },
    ]);
}

const [BasicDrawer, drawerApi] = useVbenDrawer({
  onCancel: handleCancel,
  onConfirm: handleConfirm,
  onOpenChange: async (isOpen) => {
    if (!isOpen) {
      return null;
    }
    drawerApi.drawerLoading(true);

    const { tagId, parentId } = drawerApi.getData() as {
      tagId?: number | string;
      parentId?: number | string;
    };
    isUpdate.value = !!tagId;

    if (isUpdate.value && tagId) {
      const record = await recipeTagInfo(tagId);
      await formApi.setValues(record);
    } else if (parentId !== undefined) {
      await formApi.setFieldValue('parentId', parentId);
    }
    await setupTreeSelect();
    drawerApi.drawerLoading(false);
  },
});

async function handleConfirm() {
  try {
    drawerApi.drawerLoading(true);
    const { valid } = await formApi.validate();
    if (!valid) {
      return;
    }
    const data = cloneDeep(await formApi.getValues());
    await (isUpdate.value ? recipeTagUpdate(data) : recipeTagAdd(data));
    emit('reload');
    await handleCancel();
  } catch (error) {
    console.error(error);
  } finally {
    drawerApi.drawerLoading(false);
  }
}

async function handleCancel() {
  drawerApi.close();
  await formApi.resetForm();
}
</script>

<template>
  <BasicDrawer :close-on-click-modal="false" :title="title" class="w-[600px]">
    <BasicForm />
  </BasicDrawer>
</template>
